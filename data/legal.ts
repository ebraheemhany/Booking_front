import { SITE } from "@/lib/site";

// علامات اتجاه عشان الرقم ما يتقلبش وسط الكلام العربي
const PHONE = `\u2066${SITE.phone}\u2069`;

interface LegalSection {
  title: string;
  body: string[];
}

export interface LegalDocument {
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
}

/**
 * مسودة مكتوبة على أساس طريقة عمل الموقع دلوقتي.
 * لازم صاحب المشروع أو محامي يراجعها قبل النشر، وتتحدّث لما الـ backend
 * أو الدفع بالبطاقة يشتغلوا.
 */
export const terms: Record<"ar" | "en", LegalDocument> = {
  ar: {
    updatedAt: "2026-12-27",
    intro:
      "الشروط دي بتوضح إزاي الحجز بيتم على مسار، وإيه المطلوب منك ومننا. استخدامك للموقع معناه إنك موافق عليها.",
    sections: [
      {
        title: "الخدمة",
        body: [
          "مسار بيرتب حجز سيارات ليموزين بسائق، واستقبال وتوصيل من المطار وإليه، وإقامات في فنادق وشقق داخل مصر.",
        ],
      },
      {
        title: "الحجز والتأكيد",
        body: [
          "الحجز على الموقع طلب، وبيتأكد لما فريقنا يرد عليك بالموافقة على واتساب أو بالتليفون.",
          "اتأكد إن الاسم ورقم الهاتف والموعد ومكان الالتقاء مكتوبين صح. أي تأخير بسبب بيانات غلط مش مسؤولية السائق.",
        ],
      },
      {
        title: "الأسعار والدفع",
        body: [
          "الأسعار بالجنيه المصري. لو اخترت عملة تانية فالمبلغ المعروض تقريبي حسب سعر الصرف وقت العرض، والدفع بيتم بالجنيه.",
          "سعر السيارة بيختلف حسب نوع المشوار، والسعر النهائي هو اللي ظاهر في صفحة مراجعة الحجز.",
          "سعر باقات الفاست تراك المعروض هو بداية السعر، وبنأكد السعر النهائي معاك قبل الدفع.",
          "المشوار الخاص بيتحسب بالساعة، بحد أدنى 4 ساعات، ومايزيدش عن سعر الإيجار اليومي لنفس السيارة. لو بدايته أو نهايته في المطار بيتحسب بسعر مشوار المطار. ولو مسافة المشوار الخاص أو مشوار المطار أكبر من 150 كم، بنأكد معاك السعر قبل المشوار.",
          "الدفع نقدًا للسائق أو بمحفظة إلكترونية. الدفع بالبطاقة هيتاح قريبًا.",
        ],
      },
      {
        title: "كود الخصم",
        body: [
          "كود WELCOME10 بيخصم 10% من أول حجز ليموزين، ومايتجمعش مع عرض تاني.",
        ],
      },
      {
        title: "عدد الركاب والأمتعة",
        body: [
          "لكل سيارة وغرفة عدد أقصى ظاهر قبل الحجز. من حق السائق أو الفندق يرفض عدد أكبر من المحجوز.",
        ],
      },
      {
        title: "التعديل والإلغاء",
        body: [
          "تقدر تلغي أي حجز قادم من صفحة حجوزاتي، ولو كنت بعته لنا على واتساب بلّغنا بالإلغاء هناك كمان.",
          "سياسة إلغاء الغرفة مكتوبة جنب سعرها قبل الحجز، وهي اللي بتتطبق.",
        ],
      },
      {
        title: "التواصل",
        body: [`لأي سؤال عن الشروط: ${SITE.email} أو ${PHONE}.`],
      },
    ],
  },
  en: {
    updatedAt: "2026-12-27",
    intro:
      "These terms explain how booking works on Masar, and what we expect from each other. By using the site you agree to them.",
    sections: [
      {
        title: "The service",
        body: [
          "Masar arranges chauffeured limousines, airport pick-ups and drop-offs, and stays in hotels and apartments across Egypt.",
        ],
      },
      {
        title: "Booking and confirmation",
        body: [
          "A booking made on the site is a request. It is confirmed once our team accepts it on WhatsApp or by phone.",
          "Please make sure your name, phone number, time and meeting point are correct. The driver is not responsible for delays caused by wrong details.",
        ],
      },
      {
        title: "Prices and payment",
        body: [
          "Prices are in Egyptian pounds. If you choose another currency, the amount shown is an estimate based on the current exchange rate, and you pay in Egyptian pounds.",
          "The price of a car depends on the type of trip. The final price is the one shown on the review page.",
          "Fast Track prices are starting prices. We confirm the final price with you before you pay.",
          "Private rides are charged by the hour, with a 4-hour minimum, and never cost more than the daily rental of the same car. A private ride that starts or ends at an airport is charged at the airport transfer price. If a private ride or an airport transfer is longer than 150 km, we confirm the price with you before the ride.",
          "You can pay the driver in cash or use a mobile wallet. Card payment is coming soon.",
        ],
      },
      {
        title: "Promo code",
        body: [
          "WELCOME10 takes 10% off your first limousine booking. It cannot be combined with another offer.",
        ],
      },
      {
        title: "Passengers and luggage",
        body: [
          "Every car and room has a maximum shown before you book. The driver or hotel may refuse a larger group than the one booked.",
        ],
      },
      {
        title: "Changes and cancellation",
        body: [
          "You can cancel an upcoming booking from the My bookings page. If you already sent it to us on WhatsApp, please tell us there too.",
          "Each room's cancellation policy is shown next to its price before you book, and that policy applies.",
        ],
      },
      {
        title: "Contact",
        body: [
          `Questions about these terms: ${SITE.email} or ${PHONE}.`,
        ],
      },
    ],
  },
};

export const privacy: Record<"ar" | "en", LegalDocument> = {
  ar: {
    updatedAt: "2026-12-25",
    intro: "الصفحة دي بتوضح إيه البيانات اللي بنستخدمها، وبتتحفظ فين، وبتوصل لمين.",
    sections: [
      {
        title: "بيانات الحجز",
        body: [
          "لما تحجز بنطلب الاسم والبريد ورقم الهاتف، والدولة لو حبيت، مع تفاصيل الرحلة أو الإقامة.",
          "الحجوزات والملف الشخصي والصورة والعناوين محفوظة في المتصفح على جهازك. بتوصل لفريقنا لما تبعت الحجز على واتساب.",
        ],
      },
      {
        title: "الحساب",
        body: [
          "لو أنشأت حساب بنستخدم اسمك وبريدك وكلمة المرور لتسجيل دخولك وإرسال أكواد التحقق.",
        ],
      },
      {
        title: "الدفع",
        body: ["الموقع مابيطلبش بيانات بطاقتك ومابيحفظهاش."],
      },
      {
        title: "خدمات بنعتمد عليها",
        body: [
          "الخرائط والبحث عن الأماكن من OpenStreetMap وPhoton وOSRM، وبيوصلهم المكان اللي بتدور عليه أو بتحدده.",
          "المساعد الذكي بيستخدم Google Gemini، فماتكتبش فيه بيانات حساسة زي أرقام البطاقات أو جواز السفر.",
          "لو كلمتنا على واتساب بتنطبق كمان سياسة خصوصية واتساب.",
        ],
      },
      {
        title: "الموقع الجغرافي",
        body: [
          "بنطلب موقعك بس لو ضغطت «استخدام الموقع الحالي»، وتقدر ترفض وتكتب العنوان بنفسك.",
        ],
      },
      {
        title: "ملفات الكوكيز",
        body: [
          "بنحفظ العملة واللغة اللي اخترتها، وجلسة الدخول لو عندك حساب. مفيش كوكيز إعلانات.",
        ],
      },
      {
        title: "حذف بياناتك",
        body: [
          "من الملف الشخصي اضغط «مسح بياناتي» وهيتمسح كل اللي محفوظ على جهازك.",
          `لحذف حسابك أو أي بيانات بعتها لنا، راسلنا على ${SITE.email}.`,
        ],
      },
    ],
  },
  en: {
    updatedAt: "2026-12-25",
    intro:
      "This page explains which data we use, where it is stored and who receives it.",
    sections: [
      {
        title: "Booking details",
        body: [
          "When you book, we ask for your name, email and phone number, your country if you wish, and the details of your trip or stay.",
          "Your bookings, profile, photo and addresses are stored in the browser on your device. They reach our team when you send the booking on WhatsApp.",
        ],
      },
      {
        title: "Your account",
        body: [
          "If you create an account, we use your name, email and password to sign you in and send verification codes.",
        ],
      },
      {
        title: "Payment",
        body: ["The site does not ask for your card details or store them."],
      },
      {
        title: "Services we rely on",
        body: [
          "Maps and place search come from OpenStreetMap, Photon and OSRM. They receive the place you search for or select.",
          "The AI assistant uses Google Gemini, so please do not type sensitive data such as card or passport numbers.",
          "If you contact us on WhatsApp, WhatsApp's privacy policy also applies.",
        ],
      },
      {
        title: "Location",
        body: [
          "We ask for your location only if you tap “Use current location”. You can decline and type the address instead.",
        ],
      },
      {
        title: "Cookies",
        body: [
          "We remember your currency and language, and your session if you have an account. There are no advertising cookies.",
        ],
      },
      {
        title: "Deleting your data",
        body: [
          "On your profile page, choose “Clear my data” to remove everything stored on your device.",
          `To delete your account or anything you sent us, write to ${SITE.email}.`,
        ],
      },
    ],
  },
};
