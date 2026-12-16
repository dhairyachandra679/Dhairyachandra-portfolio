import { supabase, isSupabaseConfigured } from './supabase';

/**
 * Logs an administrative action to `activity_logs` without ever recording secrets.
 */
export async function logActivity({ action, entityType, entityLabel, details = '' }) {
  if (!isSupabaseConfigured || !supabase) return;
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.from('activity_logs').insert({
      admin_id: user.id,
      action,
      entity_type: entityType,
      entity_label: entityLabel,
      details
    });
  } catch {
    // Non-blocking audit log
  }
}

/**
 * Verifies against the `admin_users` table (enforced by RLS) whether
 * the current authenticated user is an active administrator.
 */
export async function verifyAdminAuthorization(userId) {
  if (!isSupabaseConfigured || !supabase || !userId) {
    return { isAdmin: false, adminProfile: null };
  }

  const { data, error } = await supabase
    .from('admin_users')
    .select('id, email, full_name, role, is_active')
    .eq('user_id', userId)
    .eq('is_active', true)
    .eq('role', 'admin')
    .maybeSingle();

  if (error || !data) {
    return { isAdmin: false, adminProfile: null };
  }

  return { isAdmin: true, adminProfile: data };
}

export async function signInAdmin(email, password) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.'
    );
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password
  });

  if (error) {
    throw new Error(error.message || 'Invalid login credentials.');
  }

  const user = data?.user;
  if (!user) {
    throw new Error('Authentication failed.');
  }

  const { isAdmin, adminProfile } = await verifyAdminAuthorization(user.id);
  if (!isAdmin) {
    await supabase.auth.signOut();
    throw new Error(
      'Unauthorized: This account is not registered as an administrator in admin_users.'
    );
  }

  await logActivity({
    action: 'Login',
    entityType: 'Auth',
    entityLabel: adminProfile.email,
    details: 'Administrator signed in'
  });

  return { user, adminProfile, session: data.session };
}

export async function signOutAdmin() {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.auth.signOut();
}

export async function sendPasswordReset(email) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured.');
  }

  const redirectTo = `${window.location.origin}/admin/login`;
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
    redirectTo
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function getCurrentAdminSession() {
  if (!isSupabaseConfigured || !supabase) {
    return { session: null, isAdmin: false, adminProfile: null };
  }

  const { data: { session }, error } = await supabase.auth.getSession();
  if (error || !session?.user) {
    return { session: null, isAdmin: false, adminProfile: null };
  }

  const { isAdmin, adminProfile } = await verifyAdminAuthorization(session.user.id);
  if (!isAdmin) {
    return { session: null, isAdmin: false, adminProfile: null };
  }

  return { session, isAdmin: true, adminProfile };
}
