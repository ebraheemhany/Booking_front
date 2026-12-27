import { mockCars } from "./mockCars";

type Text = { ar: string; en: string };

export interface FastTrackPackage {
  id: "essential" | "plus" | "vip";
  name: Text;
  description: Text;
  /** بالجنيه */
  priceFrom: number;
  priceUnit: Text;
  features: Text[];
  featured?: boolean;
}

// أسعار مقترحة على أساس أسعار السوق المنشورة في ديسمبر 2026.
// راجعها على تكلفتك الفعلية مع مقدم الخدمة في المطار قبل النشر.
const ASSISTANCE_PRICE = 2900;
const VIP_PRICE = 11900;
const cheapestTransfer = Math.min(
  ...mockCars.map(({ pricing }) => pricing.arrival?.price ?? Infinity),
);

export const fastTrackPackages: FastTrackPackage[] = [
  {
    id: "essential",
    name: { ar: "الأساسية", en: "Essential" },
    description: {
      ar: "مرافق يساعدك في إجراءات المطار خطوة بخطوة.",
      en: "An assistant guides you through the airport, step by step.",
    },
    priceFrom: ASSISTANCE_PRICE,
    priceUnit: { ar: "للفرد", en: "per person" },
    features: [
      { ar: "استقبال بلافتة باسمك", en: "Welcome with a name sign" },
      { ar: "مسار سريع في الجوازات", en: "Fast-track passport control" },
      { ar: "مساعدة في إجراءات التأشيرة", en: "Help with visa paperwork" },
      { ar: "مساعدة في استلام الأمتعة", en: "Help with baggage claim" },
    ],
  },
  {
    id: "plus",
    name: { ar: "بلس", en: "Plus" },
    description: {
      ar: "المرافقة في المطار مع سيارة خاصة إلى وجهتك في القاهرة.",
      en: "Airport assistance plus a private car to your Cairo address.",
    },
    priceFrom: ASSISTANCE_PRICE + cheapestTransfer,
    priceUnit: { ar: "لمسافر واحد مع السيارة", en: "one traveller, car included" },
    features: [
      { ar: "كل خدمات الباقة الأساسية", en: "Everything in Essential" },
      { ar: "سيارة بسائق حتى 4 ركاب", en: "Car and driver for up to 4 people" },
      { ar: "توصيل من المطار أو إليه", en: "Transfer from or to the airport" },
      {
        ar: "تضيف المرافقة فقط لكل مسافر إضافي",
        en: "Extra travellers pay for assistance only",
      },
    ],
    featured: true,
  },
  {
    id: "vip",
    name: { ar: "VIP مع الصالة", en: "VIP Lounge" },
    description: {
      ar: "تنهي الإجراءات وأنت مرتاح في صالة كبار الزوار.",
      en: "Relax in the VIP lounge while your formalities are completed.",
    },
    priceFrom: VIP_PRICE,
    priceUnit: { ar: "للفرد", en: "per person" },
    features: [
      { ar: "استقبال عند الطائرة", en: "Welcome at the aircraft" },
      { ar: "دخول صالة كبار الزوار", en: "VIP lounge access" },
      { ar: "إنهاء الجوازات نيابة عنك", en: "Passport formalities handled for you" },
      { ar: "استلام الأمتعة ومرافقتك للخارج", en: "Baggage collected, escort to the exit" },
    ],
  },
];

export const fastTrackSteps = [
  {
    id: "welcome",
    title: { ar: "الاستقبال", en: "Welcome" },
    text: {
      ar: "مرافقك في انتظارك بلافتة عليها اسمك.",
      en: "Your assistant is waiting with your name on a sign.",
    },
  },
  {
    id: "passport",
    title: { ar: "الجوازات", en: "Passport control" },
    text: {
      ar: "مسار سريع ومساعدة في إجراءات التأشيرة.",
      en: "A fast-track lane and help with your visa paperwork.",
    },
  },
  {
    id: "baggage",
    title: { ar: "الأمتعة", en: "Baggage" },
    text: {
      ar: "يساعدك في استلام حقائبك من السير.",
      en: "Help collecting your bags from the belt.",
    },
  },
  {
    id: "car",
    title: { ar: "السيارة", en: "Your car" },
    text: {
      ar: "سائق خاص يوصلك إلى وجهتك مع باقة بلس.",
      en: "A private driver takes you onward with the Plus package.",
    },
  },
] as const;

export const fastTrackCopy = {
  ar: {
    eyebrow: "للوصول والمغادرة",
    title: "اختر باقة الفاست تراك",
    from: "ابتداءً من",
    popular: "الأنسب لأغلب المسافرين",
    cta: "احجز عبر واتساب",
    message: "باقة فاست تراك",
    note: "احجز قبل موعدك بـ 48 ساعة على الأقل. نؤكد السعر النهائي والتوفر حسب الصالة والجنسية قبل الدفع. رسوم التأشيرة غير مشمولة.",
    packagesLink: "شاهد باقات الفاست تراك",
    stepsTitle: "من الطائرة إلى سيارتك في أربع خطوات",
    carsLink: "أو احجز سيارة المطار فقط",
  },
  en: {
    eyebrow: "Arrivals and departures",
    title: "Choose your Fast Track package",
    from: "From",
    popular: "Best for most travellers",
    cta: "Book on WhatsApp",
    message: "Fast Track package",
    note: "Book at least 48 hours ahead. We confirm the final price and availability for your terminal and nationality before you pay. Visa fees are not included.",
    packagesLink: "View Fast Track packages",
    stepsTitle: "From the plane to your car in four steps",
    carsLink: "Or book just the airport car",
  },
};
