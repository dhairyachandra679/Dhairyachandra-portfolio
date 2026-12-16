import { supabase, isSupabaseConfigured } from './supabase';

const BUCKET_RULES = {
  certificates: {
    maxBytes: 10 * 1024 * 1024, // 10 MB
    allowedMimes: ['application/pdf', 'image/png', 'image/jpeg', 'image/webp'],
    allowedExts: ['pdf', 'png', 'jpg', 'jpeg', 'webp'],
    isPublic: false
  },
  documents: {
    maxBytes: 15 * 1024 * 1024, // 15 MB
    allowedMimes: ['application/pdf', 'image/png', 'image/jpeg', 'image/webp'],
    allowedExts: ['pdf', 'png', 'jpg', 'jpeg', 'webp'],
    isPublic: false
  },
  'project-images': {
    maxBytes: 5 * 1024 * 1024, // 5 MB
    allowedMimes: ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'],
    allowedExts: ['png', 'jpg', 'jpeg', 'webp', 'svg'],
    isPublic: true
  },
  'profile-images': {
    maxBytes: 5 * 1024 * 1024, // 5 MB
    allowedMimes: ['image/png', 'image/jpeg', 'image/webp'],
    allowedExts: ['png', 'jpg', 'jpeg', 'webp'],
    isPublic: true
  }
};

export function validateUploadFile(file, bucket) {
  if (!file) throw new Error('No file selected.');
  const rules = BUCKET_RULES[bucket];
  if (!rules) throw new Error(`Unsupported storage bucket: ${bucket}`);

  const ext = (file.name.split('.').pop() || '').toLowerCase();
  if (!rules.allowedExts.includes(ext)) {
    throw new Error(
      `Invalid file extension (.${ext}). Allowed: ${rules.allowedExts.join(', ')}`
    );
  }

  if (file.type && !rules.allowedMimes.includes(file.type)) {
    throw new Error(`Invalid MIME type (${file.type}).`);
  }

  if (file.size > rules.maxBytes) {
    const maxMb = Math.round(rules.maxBytes / (1024 * 1024));
    throw new Error(`File exceeds ${maxMb} MB size limit.`);
  }
}

function sanitizeFileName(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]/g, '-')
    .replace(/-+/g, '-');
}

/**
 * Validates and uploads a file to Supabase Storage.
 * Returns { storagePath, publicUrl, mimeType, fileSize, fileName }.
 */
export async function uploadToStorage(file, bucket, folder = 'uploads', onProgress) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured. Please set up .env first.');
  }

  validateUploadFile(file, bucket);

  if (onProgress) onProgress(15);

  const safeName = sanitizeFileName(file.name);
  const storagePath = `${folder}/${Date.now()}-${safeName}`;

  if (onProgress) onProgress(45);

  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(storagePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type || undefined
    });

  if (uploadError) {
    throw new Error(uploadError.message || 'Storage upload failed.');
  }

  if (onProgress) onProgress(85);

  const rules = BUCKET_RULES[bucket];
  let resolvedUrl = null;

  if (rules.isPublic) {
    const { data: pubData } = supabase.storage.from(bucket).getPublicUrl(storagePath);
    resolvedUrl = pubData?.publicUrl || null;
  } else {
    const { data: signedData } = await supabase.storage
      .from(bucket)
      .createSignedUrl(storagePath, 3600);
    resolvedUrl = signedData?.signedUrl || null;
  }

  if (onProgress) onProgress(100);

  return {
    storagePath,
    url: resolvedUrl,
    mimeType: file.type,
    fileSize: file.size,
    fileName: file.name
  };
}

/**
 * Generates a short-lived signed URL for private bucket previews.
 */
export async function getSignedPreviewUrl(bucket, storagePath, expiresInSeconds = 300) {
  if (!isSupabaseConfigured || !supabase || !storagePath) return null;
  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUrl(storagePath, expiresInSeconds);

  if (error) return null;
  return data?.signedUrl || null;
}

export async function removeFromStorage(bucket, storagePath) {
  if (!isSupabaseConfigured || !supabase || !storagePath) return;
  await supabase.storage.from(bucket).remove([storagePath]);
}
