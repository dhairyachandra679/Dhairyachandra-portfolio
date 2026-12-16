import { supabase, isSupabaseConfigured } from './supabase';
import { logActivity } from './authService';
import { getSignedPreviewUrl, removeFromStorage } from './storageService';

export async function getAllCertificatesAdmin() {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data || [];
}

export async function saveCertificate(payload, existingId = null) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');

  if (existingId) {
    const { data, error } = await supabase
      .from('certificates')
      .update(payload)
      .eq('id', existingId)
      .select()
      .single();
    if (error) throw new Error(error.message);
    await logActivity({
      action: 'Certificate updated',
      entityType: 'Certificate',
      entityLabel: data.title
    });
    return data;
  }

  const { data, error } = await supabase
    .from('certificates')
    .insert(payload)
    .select()
    .single();
  if (error) throw new Error(error.message);
  await logActivity({
    action: 'Certificate uploaded',
    entityType: 'Certificate',
    entityLabel: data.title
  });
  return data;
}

export async function deleteCertificate(cert) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');
  if (cert.storage_path) {
    await removeFromStorage('certificates', cert.storage_path);
  }
  const { error } = await supabase.from('certificates').delete().eq('id', cert.id);
  if (error) throw new Error(error.message);
  await logActivity({
    action: 'Certificate deleted',
    entityType: 'Certificate',
    entityLabel: cert.title
  });
}

export async function resolveCertificatePreviewUrl(cert) {
  if (!cert) return null;
  if (cert.storage_path) {
    const signed = await getSignedPreviewUrl('certificates', cert.storage_path, 300);
    if (signed) return signed;
  }
  return cert.file_path || null;
}
