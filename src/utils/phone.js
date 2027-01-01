// =========================================================================
// PHONE, PIN & WHATSAPP HELPERS
// =========================================================================

/**
 * Generates a random 4-digit numeric PIN string (1000–9999).
 */
export function generateFourDigitPin() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

/**
 * Strips non-digits and returns the last 9 digits for consistent Malawi matching.
 */
export function normalizePhone(phone = '') {
  return String(phone).replace(/\D/g, '').slice(-9);
}

/**
 * Builds a pre-filled WhatsApp click-to-chat URL for sending a private login PIN.
 */
export function buildWhatsAppPinUrl(phone, name, roleLabel, pin) {
  const digits = normalizePhone(phone);
  const message =
    `Hello ${name}! Welcome to the Sekani Kindergarten Portal.\n` +
    `Your private ${roleLabel} login PIN is: *${pin}*\n\n` +
    `Portal link: https://sekani-kindergarten-mw.vercel.app\n` +
    `Please keep your PIN private.`;

  return `https://wa.me/265${digits}?text=${encodeURIComponent(message)}`;
}
