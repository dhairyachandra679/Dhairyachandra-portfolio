import { supabase, isSupabaseConfigured } from './supabase';
import { logActivity } from './authService';
import { getSignedPreviewUrl, removeFromStorage } from './storageService';

export async function getAllDocumentsAdmin() {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('documents')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data || [];
}

export async function saveDocument(payload, existingId = null) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');

  // If setting as active resume, unset previous active resumes and update social_links
  if (payload.is_active_resume && payload.category === 'Resume') {
    await supabase
      .from('documents')
      .update({ is_active_resume: false })
      .eq('category', 'Resume');
  }

  let saved;
  if (existingId) {
    const { data, error } = await supabase
      .from('documents')
      .update(payload)
      .eq('id', existingId)
      .select()
      .single();
    if (error) throw new Error(error.message);
    saved = data;
    await logActivity({
      action: payload.is_active_resume ? 'Resume replaced' : 'Document updated',
      entityType: 'Document',
      entityLabel: data.title
    });
  } else {
    const { data, error } = await supabase
      .from('documents')
      .insert(payload)
      .select()
      .single();
    if (error) throw new Error(error.message);
    saved = data;
    await logActivity({
      action: payload.is_active_resume ? 'Resume replaced' : 'Document uploaded',
      entityType: 'Document',
      entityLabel: data.title
    });
  }

  return saved;
}

export async function setActiveResume(doc) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');

  await supabase
    .from('documents')
    .update({ is_active_resume: false })
    .eq('category', 'Resume');

  const { data, error } = await supabase
    .from('documents')
    .update({ is_active_resume: true, is_published: true })
    .eq('id', doc.id)
    .select()
    .single();

  if (error) throw new Error(error.message);

  // Sync social_links resume_url if a public/signed url is available
  const resolvedUrl = doc.storage_path
    ? await getSignedPreviewUrl('documents', doc.storage_path, 3600)
    : doc.file_path;

  if (resolvedUrl) {
    await supabase
      .from('social_links')
      .update({ resume_url: resolvedUrl })
      .neq('id', '00000000-0000-0000-0000-000000000000');
  }

  await logActivity({
    action: 'Resume replaced',
    entityType: 'Resume',
    entityLabel: doc.title,
    details: `Version ${doc.version || 1} published as active resume`
  });

  return data;
}

export async function deleteDocument(doc) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');
  if (doc.storage_path) {
    await removeFromStorage('documents', doc.storage_path);
  }
  const { error } = await supabase.from('documents').delete().eq('id', doc.id);
  if (error) throw new Error(error.message);
  await logActivity({
    action: 'Document deleted',
    entityType: 'Document',
    entityLabel: doc.title
  });
}

export async function resolveDocumentPreviewUrl(doc) {
  if (!doc) return null;
  if (doc.storage_path) {
    const signed = await getSignedPreviewUrl('documents', doc.storage_path, 300);
    if (signed) return signed;
  }
  return doc.file_path || null;
}
