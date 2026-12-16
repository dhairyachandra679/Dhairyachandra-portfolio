import { supabase, isSupabaseConfigured } from './supabase';
import { logActivity } from './authService';

export async function getAllSkillsAdmin() {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('skills')
    .select('*')
    .order('category', { ascending: true })
    .order('display_order', { ascending: true });
  if (error) throw new Error(error.message);
  return data || [];
}

export async function saveSkill(payload, existingId = null) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');

  if (existingId) {
    const { data, error } = await supabase
      .from('skills')
      .update(payload)
      .eq('id', existingId)
      .select()
      .single();
    if (error) throw new Error(error.message);
    await logActivity({
      action: 'Skill modified',
      entityType: 'Skill',
      entityLabel: data.name
    });
    return data;
  }

  const { data, error } = await supabase
    .from('skills')
    .insert(payload)
    .select()
    .single();
  if (error) throw new Error(error.message);
  await logActivity({
    action: 'Skill added',
    entityType: 'Skill',
    entityLabel: data.name
  });
  return data;
}

export async function deleteSkill(id, name) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');
  const { error } = await supabase.from('skills').delete().eq('id', id);
  if (error) throw new Error(error.message);
  await logActivity({
    action: 'Skill deleted',
    entityType: 'Skill',
    entityLabel: name
  });
}
