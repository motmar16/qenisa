import { supabase } from './supabase';

export async function fetchEvents() {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('event_date', { ascending: true });

  if (error) throw error;
  return data;
}

export async function createEvent(event) {
  const { data, error } = await supabase
    .from('events')
    .insert({
      title: event.title,
      description: event.description || '',
      event_date: event.event_date,
      type: event.type || 'event',
      author: event.author,
      emoji: event.emoji || '💕',
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateEvent(id, event) {
  const { data, error } = await supabase
    .from('events')
    .update({
      title: event.title,
      description: event.description || '',
      event_date: event.event_date,
      type: event.type || 'event',
      author: event.author,
      emoji: event.emoji || '💕',
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteEvent(id) {
  const { error } = await supabase.from('events').delete().eq('id', id);
  if (error) throw error;
}
