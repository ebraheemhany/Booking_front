/** بيانات التواصل في مكان واحد */
export const SITE = {
  name: "Masar",
  whatsapp: "201050931447",
  phone: "+20 105 093 1447",
  email: "ebraheemhany2004@gmail.com",
  // حط لينك الصفحة نفسها. اللي فاضي أيقونته مابتظهرش.
  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
    x: "",
  },
};

/** أعداد العملاء وتقييماتهم. خليها true لما تكون الأرقام والتقييمات حقيقية وتقدر تثبتها. */
export const SHOW_SOCIAL_PROOF: boolean = false;

/** قسم المدونة. خليها true لما صفحات المقالات تتعمل. */
export const SHOW_BLOG: boolean = false;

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
