import { supabase } from './supabase';

const BUCKET = 'photos';

export function getPhotoUrl(storagePath) {
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(storagePath);
  return data.publicUrl;
}

function withUrl(photo) {
  return { ...photo, url: getPhotoUrl(photo.storage_path) };
}

export async function fetchPhotos() {
  const { data, error } = await supabase
    .from('photos')
    .select('*')
    .order('photo_date', { ascending: false, nullsFirst: true });

  if (error) throw error;
  return data.map(withUrl);
}

export async function uploadPhoto(file, { caption, photo_date, author }) {
  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const storagePath = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(storagePath, file, { contentType: file.type });

  if (uploadError) throw uploadError;

  const { data, error } = await supabase
    .from('photos')
    .insert({
      storage_path: storagePath,
      caption: caption || '',
      photo_date: photo_date || null,
      author,
    })
    .select()
    .single();

  if (error) throw error;
  return withUrl(data);
}

export async function deletePhoto(photo) {
  const { error: storageError } = await supabase.storage
    .from(BUCKET)
    .remove([photo.storage_path]);

  if (storageError) throw storageError;

  const { error } = await supabase.from('photos').delete().eq('id', photo.id);
  if (error) throw error;
}
