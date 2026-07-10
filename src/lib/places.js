import { supabase } from './supabase';

export async function fetchPlaces() {
  const { data, error } = await supabase
    .from('places')
    .select('*')
    .order('visit_date', { ascending: true, nullsFirst: true });

  if (error) throw error;
  return data;
}

export async function createPlace(place) {
  const { data, error } = await supabase
    .from('places')
    .insert({
      name: place.name,
      description: place.description || '',
      lat: Number(place.lat),
      lng: Number(place.lng),
      visit_date: place.visit_date || null,
      author: place.author,
      emoji: place.emoji || '📍',
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updatePlace(id, place) {
  const { data, error } = await supabase
    .from('places')
    .update({
      name: place.name,
      description: place.description || '',
      lat: Number(place.lat),
      lng: Number(place.lng),
      visit_date: place.visit_date || null,
      author: place.author,
      emoji: place.emoji || '📍',
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deletePlace(id) {
  const { error } = await supabase.from('places').delete().eq('id', id);
  if (error) throw error;
}
