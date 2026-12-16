import { supabase, isSupabaseConfigured } from './supabase';
import { logActivity } from './authService';

export async function getAllProjectsAdmin() {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw new Error(error.message);
  return data || [];
}

export async function saveProject(projectPayload, existingId = null) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured.');
  }

  const slug =
    projectPayload.slug ||
    projectPayload.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

  const payload = { ...projectPayload, slug };

  if (existingId) {
    const { data, error } = await supabase
      .from('projects')
      .update(payload)
      .eq('id', existingId)
      .select()
      .single();
    if (error) throw new Error(error.message);
    await logActivity({
      action: payload.is_published ? 'Project published' : 'Project updated',
      entityType: 'Project',
      entityLabel: data.name
    });
    return data;
  }

  const { data, error } = await supabase
    .from('projects')
    .insert(payload)
    .select()
    .single();
  if (error) throw new Error(error.message);
  await logActivity({
    action: payload.is_published ? 'Project published' : 'Project created',
    entityType: 'Project',
    entityLabel: data.name
  });
  return data;
}

export async function reorderProjects(orderedProjects) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured.');
  }

  // Persist sequential display_order (1..N) for all reordered projects
  const updates = orderedProjects.map((proj, index) =>
    supabase
      .from('projects')
      .update({ display_order: index + 1 })
      .eq('id', proj.id)
  );

  const results = await Promise.all(updates);
  const firstErr = results.find((r) => r.error)?.error;
  if (firstErr) throw new Error(firstErr.message);

  await logActivity({
    action: 'Projects reordered',
    entityType: 'Project',
    entityLabel: orderedProjects.map((p) => p.name).join(' → ')
  });
}

export async function deleteProject(id, name) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) throw new Error(error.message);
  await logActivity({
    action: 'Project deleted',
    entityType: 'Project',
    entityLabel: name
  });
}
