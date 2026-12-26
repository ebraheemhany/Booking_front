/**
 * بيانات التواصل في مكان واحد.
 * القيم دي تجريبية — لازم تتغير للبيانات الحقيقية قبل النشر.
 */
export const SITE = {
  name: "Masar",
  whatsapp: "201234567890",
  phone: "+20 123 456 7890",
  email: "info@masar.com",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
    x: "https://x.com",
  },
} as const;

/**
 * الدفع بالبطاقة مقفول لحد ما بوابة الدفع تتوصل.
 * بعد التوصيل: خليها true ونادِ البوابة من handleConfirm في صفحة الدفع.
 */
export const CARD_PAYMENT_READY: boolean = false;

/** رابط واتساب، ولو فيه رسالة بتتكتب جاهزة عند العميل */
export const whatsappUrl = (message?: string) =>
  `https://wa.me/${SITE.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;
