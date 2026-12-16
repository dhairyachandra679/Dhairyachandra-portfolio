import { supabase, isSupabaseConfigured } from './supabase';
import { logActivity } from './authService';
import { getSignedPreviewUrl } from './storageService';

/**
 * Fetches all published portfolio content for the public website in parallel.
 * Respects RLS (only is_published = true rows are returned to public visitors).
 */
export async function fetchPublishedPortfolio() {
  if (!isSupabaseConfigured || !supabase) return null;

  const [
    profileRes,
    projectsRes,
    skillsRes,
    certificatesRes,
    educationRes,
    achievementsRes,
    trainingRes,
    socialRes,
    resumeRes
  ] = await Promise.all([
    supabase.from('profiles').select('*').eq('is_published', true).limit(1).maybeSingle(),
    supabase.from('projects').select('*').eq('is_published', true).order('display_order', { ascending: true }),
    supabase.from('skills').select('*').eq('is_published', true).order('display_order', { ascending: true }),
    supabase.from('certificates').select('*').eq('is_published', true).order('display_order', { ascending: true }),
    supabase.from('education').select('*').eq('is_published', true).order('display_order', { ascending: true }),
    supabase.from('achievements').select('*').eq('is_published', true).order('display_order', { ascending: true }),
    supabase.from('training').select('*').eq('is_published', true).order('display_order', { ascending: true }),
    supabase.from('social_links').select('*').eq('is_published', true).limit(1).maybeSingle(),
    supabase
      .from('documents')
      .select('*')
      .eq('category', 'Resume')
      .eq('is_active_resume', true)
      .eq('is_published', true)
      .limit(1)
      .maybeSingle()
  ]);

  let activeResumeUrl = socialRes.data?.resume_url || '/resume.pdf';
  if (resumeRes.data) {
    if (resumeRes.data.storage_path) {
      const signed = await getSignedPreviewUrl('documents', resumeRes.data.storage_path, 3600);
      if (signed) activeResumeUrl = signed;
    } else if (resumeRes.data.file_path) {
      activeResumeUrl = resumeRes.data.file_path;
    }
  }

  return {
    profile: profileRes.data || null,
    projects: projectsRes.data || null,
    skills: skillsRes.data || null,
    certificates: certificatesRes.data || null,
    education: educationRes.data || null,
    achievements: achievementsRes.data || null,
    training: trainingRes.data || null,
    socialLinks: socialRes.data ? { ...socialRes.data, resume_url: activeResumeUrl } : null
  };
}

/**
 * Dashboard Metrics & Recent Activity Logs
 */
export async function getDashboardOverview() {
  if (!isSupabaseConfigured || !supabase) {
    return {
      totalProjects: 4,
      publishedProjects: 4,
      totalSkills: 11,
      totalCertificates: 3,
      totalDocuments: 1,
      lastUpdate: new Date().toISOString(),
      recentLogs: []
    };
  }

  const [proj, skills, certs, docs, logs] = await Promise.all([
    supabase.from('projects').select('id, is_published, updated_at'),
    supabase.from('skills').select('id, updated_at'),
    supabase.from('certificates').select('id, updated_at'),
    supabase.from('documents').select('id, updated_at'),
    supabase.from('activity_logs').select('*').order('created_at', { ascending: false }).limit(8)
  ]);

  const projRows = proj.data || [];
  const allTimestamps = [
    ...projRows.map((r) => r.updated_at),
    ...(skills.data || []).map((r) => r.updated_at),
    ...(certs.data || []).map((r) => r.updated_at),
    ...(docs.data || []).map((r) => r.updated_at)
  ].filter(Boolean);

  const lastUpdate = allTimestamps.sort().reverse()[0] || null;

  return {
    totalProjects: projRows.length,
    publishedProjects: projRows.filter((p) => p.is_published).length,
    totalSkills: (skills.data || []).length,
    totalCertificates: (certs.data || []).length,
    totalDocuments: (docs.data || []).length,
    lastUpdate,
    recentLogs: logs.data || []
  };
}

/**
 * Generic CRUD helpers for Education, Achievements, Training, Profile, Social Links
 */
export async function getEducationAdmin() {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase.from('education').select('*').order('display_order', { ascending: true });
  if (error) throw new Error(error.message);
  return data || [];
}

export async function saveEducation(payload, id = null) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');
  const res = id
    ? await supabase.from('education').update(payload).eq('id', id).select().single()
    : await supabase.from('education').insert(payload).select().single();
  if (res.error) throw new Error(res.error.message);
  await logActivity({ action: id ? 'Education updated' : 'Education added', entityType: 'Education', entityLabel: res.data.degree });
  return res.data;
}

export async function deleteEducation(id, label) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');
  const { error } = await supabase.from('education').delete().eq('id', id);
  if (error) throw new Error(error.message);
  await logActivity({ action: 'Education deleted', entityType: 'Education', entityLabel: label });
}

export async function getAchievementsAdmin() {
  if (!isSupabaseConfigured || !supabase) return { achievements: [], training: [] };
  const [ach, trn] = await Promise.all([
    supabase.from('achievements').select('*').order('display_order', { ascending: true }),
    supabase.from('training').select('*').order('display_order', { ascending: true })
  ]);
  if (ach.error) throw new Error(ach.error.message);
  if (trn.error) throw new Error(trn.error.message);
  return { achievements: ach.data || [], training: trn.data || [] };
}

export async function saveAchievement(payload, id = null) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');
  const res = id
    ? await supabase.from('achievements').update(payload).eq('id', id).select().single()
    : await supabase.from('achievements').insert(payload).select().single();
  if (res.error) throw new Error(res.error.message);
  await logActivity({ action: id ? 'Achievement updated' : 'Achievement added', entityType: 'Achievement', entityLabel: res.data.title });
  return res.data;
}

export async function deleteAchievement(id, label) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');
  const { error } = await supabase.from('achievements').delete().eq('id', id);
  if (error) throw new Error(error.message);
  await logActivity({ action: 'Achievement deleted', entityType: 'Achievement', entityLabel: label });
}

export async function saveTraining(payload, id = null) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');
  const res = id
    ? await supabase.from('training').update(payload).eq('id', id).select().single()
    : await supabase.from('training').insert(payload).select().single();
  if (res.error) throw new Error(res.error.message);
  await logActivity({ action: id ? 'Training updated' : 'Training added', entityType: 'Training', entityLabel: res.data.name });
  return res.data;
}

export async function deleteTraining(id, label) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');
  const { error } = await supabase.from('training').delete().eq('id', id);
  if (error) throw new Error(error.message);
  await logActivity({ action: 'Training deleted', entityType: 'Training', entityLabel: label });
}

export async function getProfileAdmin() {
  if (!isSupabaseConfigured || !supabase) return null;
  const { data, error } = await supabase.from('profiles').select('*').limit(1).maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function saveProfile(payload, id = null) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');
  const res = id
    ? await supabase.from('profiles').update(payload).eq('id', id).select().single()
    : await supabase.from('profiles').insert(payload).select().single();
  if (res.error) throw new Error(res.error.message);
  await logActivity({ action: 'Profile updated', entityType: 'Profile', entityLabel: res.data.full_name });
  return res.data;
}

export async function getSocialLinksAdmin() {
  if (!isSupabaseConfigured || !supabase) return null;
  const { data, error } = await supabase.from('social_links').select('*').limit(1).maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function saveSocialLinks(payload, id = null) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.');
  const res = id
    ? await supabase.from('social_links').update(payload).eq('id', id).select().single()
    : await supabase.from('social_links').insert(payload).select().single();
  if (res.error) throw new Error(res.error.message);
  await logActivity({ action: 'Settings updated', entityType: 'Social Links', entityLabel: res.data.email });
  return res.data;
}
