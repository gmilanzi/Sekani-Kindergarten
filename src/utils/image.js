// =========================================================================
// IMAGE COMPRESSION & CLOUDINARY UPLOAD HELPER
// Keeps care photos, payment proofs & receipts lightweight on 4G and
// stores them on Cloudinary (free tier) so Firestore never hits 1 MB.
// =========================================================================
const CLOUDINARY_CLOUD_NAME = 'mxyjj1cf';
const CLOUDINARY_UPLOAD_PRESET = 'sekani_uploads';

// Keeps care photos, payment proofs & receipts lightweight on 4G and
// stores them in Firebase Storage so Firestore never hits the 1 MB limit.
// =========================================================================

/**
 * Compresses an image File into a resized JPEG data URL.
 * @param {File} file - The image file selected by the user.
 * @param {number} maxWidth - Maximum width in pixels (default 800).
 * @param {number} quality - JPEG quality between 0 and 1 (default 0.72).
 * @returns {Promise<string>} Compressed base64 data URL.
 */
export function compressImageFile(file, maxWidth = 800, quality = 0.72) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No image file provided.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Failed to load image for compression.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Compresses an image File and uploads it to Cloudinary (unsigned preset).
 * Falls back to returning the compressed data URL if offline or upload fails.
 * @param {File} file - The image file selected by the user.
 * @param {string} folder - Optional Cloudinary subfolder (e.g. 'care_photos', 'receipts', 'proofs').
 * @returns {Promise<string>} Public HTTPS image URL (or base64 fallback).
 */
export async function uploadImageToCloudinary(file, folder = 'sekani_uploads') {
  const dataUrl = await compressImageFile(file);

  try {
    const formData = new FormData();
    formData.append('file', dataUrl);
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    if (folder) {
      formData.append('folder', folder);
    }

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error(`Cloudinary upload failed (${response.status})`);
    }

    const result = await response.json();
    return result.secure_url || dataUrl;
  } catch (err) {
    console.warn('Cloudinary upload fallback to base64:', err);
    return dataUrl;
  }
}

// Export alias so any existing calls keep working seamlessly
export const uploadImageToStorage = uploadImageToCloudinary;
