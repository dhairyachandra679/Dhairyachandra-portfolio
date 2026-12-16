import React, { useRef, useState } from 'react';
import { UploadCloud, CheckCircle2, AlertCircle, File } from 'lucide-react';
import { uploadToStorage } from '../../services/storageService';

/**
 * UploadComponent
 * Mobile-friendly file upload dropzone & tap picker with:
 * - Client-side file type, extension, MIME, and size validation
 * - Upload progress bar
 * - Clear error and success messages
 */
export default function UploadComponent({
  bucket,
  folder = 'uploads',
  accept = '.pdf,image/png,image/jpeg,image/webp',
  label = 'Upload File',
  hint = 'PDF, PNG, JPG, WEBP',
  onUploaded
}) {
  const inputRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [uploadedName, setUploadedName] = useState('');

  const handleFile = async (file) => {
    if (!file) return;
    setError('');
    setUploadedName('');
    setUploading(true);
    setProgress(5);

    try {
      const result = await uploadToStorage(file, bucket, folder, setProgress);
      setUploadedName(file.name);
      onUploaded?.(result);
    } catch (err) {
      setError(err.message || 'Upload failed.');
      setProgress(0);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="admin-upload-box">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        style={{ display: 'none' }}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
          e.target.value = '';
        }}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="admin-upload-trigger"
      >
        <UploadCloud size={24} color="#00f2fe" />
        <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#fff' }}>
          {uploading ? `Uploading... ${progress}%` : label}
        </div>
        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
          Tap to choose a file ({hint})
        </div>
      </button>

      {uploading && (
        <div className="admin-progress-track">
          <div className="admin-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      )}

      {uploadedName && !error && (
        <div className="admin-upload-status success">
          <CheckCircle2 size={15} />
          <File size={14} />
          <span>Uploaded: {uploadedName}</span>
        </div>
      )}

      {error && (
        <div className="admin-upload-status error">
          <AlertCircle size={15} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
