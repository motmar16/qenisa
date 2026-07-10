import { supabase } from './supabase';

const BUCKET = 'photos';

function getPhotoUrl(storagePath) {
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(storagePath);
  return data.publicUrl;
}

function withPhoto(event) {
  if (!event.photo_path) return event;
  return { ...event, photo_url: getPhotoUrl(event.photo_path) };
}

function eventPayload(fields, photo_path, includePhoto) {
  const payload = {
    title: fields.title,
    description: fields.description || '',
    event_date: fields.event_date,
    type: fields.type || 'event',
    author: fields.author,
    emoji: fields.emoji || '💕',
  };

  if (includePhoto) {
    payload.photo_path = photo_path;
  }

  return payload;
}

function formatEventError(error, hasPhoto) {
  if (error.message?.includes('photo_path')) {
    if (hasPhoto) {
      return 'Pozele la evenimente necesită o actualizare în Supabase. Rulează migration-event-photos.sql din folderul supabase.';
    }
    return 'Eroare la salvare. Contactează administratorul site-ului.';
  }
  return error.message || 'Nu am putut salva evenimentul.';
}

async function uploadEventPhoto(file) {
  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const path = `events/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { contentType: file.type });

  if (error) throw error;
  return path;
}

async function removeStoragePhoto(path) {
  if (!path) return;
  await supabase.storage.from(BUCKET).remove([path]);
}

export async function fetchEvents() {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('event_date', { ascending: true });

  if (error) throw error;
  return data.map(withPhoto);
}

export async function createEvent(event) {
  const { photoFile, removePhoto, ...fields } = event;
  let photo_path = null;

  if (photoFile) {
    photo_path = await uploadEventPhoto(photoFile);
  }

  const { data, error } = await supabase
    .from('events')
    .insert(eventPayload(fields, photo_path, Boolean(photo_path)))
    .select()
    .single();

  if (error) {
    if (photo_path) await removeStoragePhoto(photo_path);
    const err = new Error(formatEventError(error, Boolean(photoFile)));
    err.cause = error;
    throw err;
  }

  return withPhoto(data);
}

export async function updateEvent(id, event, existingPhotoPath = null) {
  const { photoFile, removePhoto, ...fields } = event;
  let photo_path = existingPhotoPath;
  const photoChanged = Boolean(photoFile || removePhoto);

  if (removePhoto && existingPhotoPath) {
    await removeStoragePhoto(existingPhotoPath);
    photo_path = null;
  }

  if (photoFile) {
    if (existingPhotoPath) {
      await removeStoragePhoto(existingPhotoPath);
    }
    photo_path = await uploadEventPhoto(photoFile);
  }

  const { data, error } = await supabase
    .from('events')
    .update(eventPayload(fields, photo_path, photoChanged))
    .eq('id', id)
    .select()
    .single();

  if (error) {
    if (photoFile && photo_path) await removeStoragePhoto(photo_path);
    const err = new Error(formatEventError(error, Boolean(photoFile)));
    err.cause = error;
    throw err;
  }

  return withPhoto(data);
}

export async function deleteEvent(id) {
  const { data: event } = await supabase
    .from('events')
    .select('photo_path')
    .eq('id', id)
    .single();

  if (event?.photo_path) {
    await removeStoragePhoto(event.photo_path);
  }

  const { error } = await supabase.from('events').delete().eq('id', id);
  if (error) throw error;
}
