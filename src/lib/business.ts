const defaultWhatsAppNumber = "50375281903";
const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? defaultWhatsAppNumber;

if (!/^\d{8,15}$/.test(whatsappNumber)) {
  throw new Error(
    "NEXT_PUBLIC_WHATSAPP_NUMBER debe contener de 8 a 15 dígitos, sin espacios ni el signo +.",
  );
}

export const BUSINESS_WHATSAPP_DISPLAY =
  whatsappNumber.length === 11 && whatsappNumber.startsWith("503")
    ? `+503 ${whatsappNumber.slice(3, 7)}-${whatsappNumber.slice(7)}`
    : `+${whatsappNumber}`;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
