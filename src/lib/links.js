/**
 * Shared links and helpers used across the site.
 */

/** Default WhatsApp appointment message (pre-encoded, exactly as the live site sends it). */
export const WHATSAPP_BOOKING_URL =
  "https://wa.me/94766200370?text=Hello%20Novagalle%20Wellness,%20I%20would%20like%20to%20book%20an%20appointment.";

export const WHATSAPP_NUMBER = "94766200370";

/** Open WhatsApp with a custom (unencoded) message. */
export function openWhatsApp(message) {
  const url = message
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    : WHATSAPP_BOOKING_URL;
  window.open(url, "_blank");
}

/** Google Maps short link used by the "Get Directions" button. */
export const DIRECTIONS_URL = "https://maps.app.goo.gl/7bHcSc9UK4STJPmY9";
