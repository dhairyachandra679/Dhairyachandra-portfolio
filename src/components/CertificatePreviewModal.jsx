import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

function isImageCertificate(certificate) {
  if (!certificate) return false;
  const mime = (certificate.mime_type || certificate.mimeType || '').toLowerCase();
  if (mime.startsWith('image/')) return true;
  const path = (certificate.filePath || certificate.file_path || '').split('?')[0].toLowerCase();
  return /\.(jpg|jpeg|png|webp|gif|svg)$/.test(path);
}

/**
 * CertificatePreviewModal
 * Portal-backed view-only preview modal supporting both PDFs and Images.
 * Keeps images proportional and properly fitted without stretching.
 * Provides ONLY Close button, Zoom controls, and Scrollable preview.
 */
export default function CertificatePreviewModal({ certificate, isOpen, onClose }) {
  const prefersReducedMotion = useReducedMotion();
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    if (!isOpen || !certificate) return;

    setZoom(100);
    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow || '';
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, certificate, onClose]);

  if (typeof document === 'undefined') return null;

  const handleZoomIn = () => setZoom((z) => Math.min(200, z + 25));
  const handleZoomOut = () => setZoom((z) => Math.max(75, z - 25));
  const handleResetZoom = () => setZoom(100);

  const isImage = isImageCertificate(certificate);

  return createPortal(
    <AnimatePresence>
      {isOpen && certificate && certificate.isAvailable && (
        <motion.div
          key={`cert-backdrop-${certificate.id}`}
          className="modal-backdrop"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-preview-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            key={`cert-modal-${certificate.id}`}
            className="modal-content-card cert-viewer-modal"
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => e.preventDefault()}
            initial={
              prefersReducedMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.94, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95, y: 12 }
            }
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Top Toolbar: Title + Zoom Controls + Close Button ONLY */}
            <div className="cert-viewer-toolbar">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-primary)', fontSize: '0.72rem' }} className="font-mono">
                  <Award size={13} />
                  <span>{certificate.organization}</span>
                </div>
                <h3 id="cert-preview-title" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', marginTop: '2px' }}>
                  {certificate.title}
                </h3>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div className="cert-zoom-controls">
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    disabled={zoom <= 75}
                    className="cert-zoom-btn"
                    aria-label="Zoom out"
                    title="Zoom Out"
                    data-cursor="button"
                  >
                    <ZoomOut size={15} />
                  </button>
                  <span className="font-mono" style={{ fontSize: '0.75rem', minWidth: '42px', textAlign: 'center', color: '#fff' }}>
                    {zoom}%
                  </span>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    disabled={zoom >= 200}
                    className="cert-zoom-btn"
                    aria-label="Zoom in"
                    title="Zoom In"
                    data-cursor="button"
                  >
                    <ZoomIn size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={handleResetZoom}
                    className="cert-zoom-btn"
                    aria-label="Reset zoom"
                    title="Reset Zoom"
                    data-cursor="button"
                  >
                    <RotateCcw size={14} />
                  </button>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  className="modal-close-btn"
                  style={{ position: 'static', width: '36px', height: '36px' }}
                  aria-label="Close certificate preview"
                  data-cursor="button"
                >
                  <X size={19} />
                </button>
              </div>
            </div>

            {/* Scrollable & Zoomable Preview */}
            <div className="cert-viewer-scroll-area">
              {isImage ? (
                <div
                  className="cert-viewer-image-stage"
                  style={{ width: `${zoom}%` }}
                >
                  <img
                    src={certificate.filePath}
                    alt={certificate.title}
                    className="cert-viewer-image"
                    draggable={false}
                  />
                </div>
              ) : (
                <div
                  className="cert-viewer-zoom-stage"
                  style={{
                    width: `${zoom}%`,
                    minHeight: `${Math.round((zoom / 100) * 520)}px`
                  }}
                >
                  <iframe
                    src={`${certificate.filePath}#toolbar=0&navpanes=0&view=FitH`}
                    title={certificate.title}
                    className="cert-viewer-iframe"
                  />
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
