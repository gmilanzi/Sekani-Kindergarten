// =========================================================================
// IMAGE COMPRESSION HELPER (Keeps care photos & receipts lightweight on 4G)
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
