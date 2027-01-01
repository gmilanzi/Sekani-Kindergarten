import React from 'react';
import { X } from 'lucide-react';

// =========================================================================
// IMAGE PREVIEW MODAL — Displays uploaded receipts & proofs of payment
// =========================================================================
export default function ImagePreviewModal({ imageUrl, onClose }) {
  if (!imageUrl) return null;

  return (
    <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-3 w-full space-y-2 shadow-2xl">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-extrabold text-stone-900">
            Uploaded Receipt / Proof
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full bg-stone-100 text-stone-700"
            aria-label="Close image preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <img
          src={imageUrl}
          alt="Uploaded document"
          className="w-full max-h-96 object-contain rounded-2xl border border-stone-200"
        />
      </div>
    </div>
  );
}
