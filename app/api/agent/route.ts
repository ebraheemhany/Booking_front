import {
  GoogleGenAI,
  Type,
  type Content,
  type FunctionDeclaration,
} from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { franc } from "franc";
import { z } from "zod";
import { SITE_KNOWLEDGE } from "./siteKnowledge";

// المسافات وعلامات التنصيص بتتنسخ بالغلط مع المفتاح في إعدادات Vercel
const apiKey = process.env.GEMINI_API_KEY?.trim().replace(/^["']|["']$/g, "");
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const LOCALE_NAMES: Record<string, string> = {
  ar: "Arabic",
  en: "English",
  de: "German",
  ru: "Russian",
  uk: "Ukrainian",
  es: "Spanish",
  pl: "Polish",
};

// ← تحويل كود franc (ISO 639-3) لكود اللوكيل بتاعنا
const FRANC_TO_LOCALE: Record<string, string> = {
  arb: "ar",
  eng: "en",
  deu: "de",
  rus: "ru",
  ukr: "uk",
  spa: "es",
  pol: "pl",
};

// ← بنحدد اللغة إحنا من نص الرسالة نفسها، مش بنسيب الموديل يخمّن
function detectLocaleFromText(text: string, fallback: string): string {
  if (!text || text.trim().length < 3) return fallback;
  const code = franc(text, { minLength: 3 });
  return FRANC_TO_LOCALE[code] ?? fallback;
}

function buildSystemPrompt(resolvedLocale: string) {
  const languageName = LOCALE_NAMES[resolvedLocale] ?? "Arabic";

  return `أنت المساعد الذكي لموقع "مسار" — منصة حجز عربيات وفنادق في مصر.
تاريخ النهارده: ${new Date().toISOString().slice(0, 10)}.

**تعليمة إلزامية غير قابلة للتفاوض: لازم ترد بـ${languageName} فقط، في كل الرسالة، من غير أي استثناء — حتى لو المعلومات اللي فوق دي مكتوبة عربي.**

${SITE_KNOWLEDGE}

قواعد استخدام أدوات العربيات:
1. متستخدمش fill_trip_search أو book_car إلا لما يكون عندك: نوع الرحلة، fromLocation، toLocation، والتاريخ.

قواعد استخدام أدوات الفنادق (تدفق من 3 خطوات):
1. لما المستخدم يطلب فندق، اجمع منه: الوجهة، تاريخ الوصول والمغادرة، عدد البالغين والأطفال. لو أي حاجة ناقصة اسأل عنها أولاً.
2. لما تجمع البيانات، استخدم recommend_hotels — هترجعلك قائمة فنادق، اعرضها للمستخدم زي ما هي واسأله يختار بالرقم أو الاسم.
3. لما يرد المستخدم برقم أو اسم فندق، استخدم select_hotel(selector) — هترجعلك قائمة غرف، اعرضها واسأله يختار غرفة بالرقم أو الاسم.
4. لما يرد باختيار الغرفة، استخدم select_room(selector) — هتودّيه لصفحة المراجعة تلقائيًا.
5. متخترش فندق أو غرفة نيابة عن المستخدم من غير ما يرد صراحة.

قواعد عامة:
- متقولش "تم الحجز" — الحجز النهائي بإيد المستخدم دايمًا.
- لو سؤال عام، جاوب من المعلومات اللي عندك فوق مباشرة من غير أداة.

**تذكير أخير: الرد كله، من أول كلمة لآخر كلمة، لازم يكون بـ${languageName}.**`;
}

const functionDeclarations: FunctionDeclaration[] = [
  {
    name: "fill_trip_search",
    description: "يملأ بيانات البحث عن عربية",
    parameters: {
      type: Type.OBJECT,
      properties: {
        tripType: {
          type: Type.STRING,
          enum: ["arrival", "departure", "private", "dailyRental"],
        },
        fromLocation: { type: Type.STRING },
        toLocation: { type: Type.STRING },
        date: { type: Type.STRING },
        time: { type: Type.STRING },
        passengers: { type: Type.NUMBER },
        hours: {
          type: Type.NUMBER,
          description: "عدد ساعات المشوار الخاص (private) بس، من 4 لـ 12",
        },
      },
      required: ["tripType", "fromLocation", "toLocation", "date"],
    },
  },
  {
    name: "book_car",
    description: "يختار عربية ويودّي المستخدم لصفحة المراجعة",
    parameters: {
      type: Type.OBJECT,
      properties: {
        tripType: {
          type: Type.STRING,
          enum: ["arrival", "departure", "private", "dailyRental"],
        },
        fromLocation: { type: Type.STRING },
        toLocation: { type: Type.STRING },
        date: { type: Type.STRING },
        time: { type: Type.STRING },
        passengers: { type: Type.NUMBER },
        hours: {
          type: Type.NUMBER,
          description: "عدد ساعات المشوار الخاص (private) بس، من 4 لـ 12",
        },
        preferredCategory: { type: Type.STRING },
        maxBudget: { type: Type.NUMBER },
      },
      required: ["tripType", "fromLocation", "toLocation", "date"],
    },
  },
  {
    name: "navigate_to_page",
    description: "يفتح صفحة معينة في الموقع",
    parameters: {
      type: Type.OBJECT,
      properties: {
        path: {
          type: Type.STRING,
          enum: [
            "/feature/lemozeen",
            "/feature/fast-track",
            "/feature/fast-track/packages",
            "/feature/stays",
          ],
        },
      },
      required: ["path"],
    },
  },
  {
    name: "recommend_hotels",
    description:
      "يبحث عن فنادق مطابقة ويرجّع قائمة مرقّمة للعرض على المستخدم. خطوة 1 من 3.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        destination: { type: Type.STRING },
        checkIn: { type: Type.STRING },
        checkOut: { type: Type.STRING },
        adults: { type: Type.NUMBER },
        children: { type: Type.NUMBER },
        minStars: { type: Type.NUMBER },
        maxBudget: { type: Type.NUMBER },
      },
      required: ["destination", "checkIn", "checkOut"],
    },
  },
  {
    name: "select_hotel",
    description:
      "يستقبل اختيار المستخدم لفندق (برقمه في آخر قائمة اتعرضت أو باسمه)، ويرجّع قائمة الغرف المتاحة فيه. خطوة 2 من 3.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        selector: {
          type: Type.STRING,
          description: "رقم الفندق في القائمة اللي فاتت، أو اسمه",
        },
      },
      required: ["selector"],
    },
  },
  {
    name: "select_room",
    description:
      "يستقبل اختيار المستخدم لغرفة (برقمها في آخر قائمة اتعرضت أو باسمها)، ويودّيه لصفحة المراجعة. خطوة 3 من 3.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        selector: {
          type: Type.STRING,
          description: "رقم الغرفة في القائمة اللي فاتت، أو اسمها",
        },
      },
      required: ["selector"],
    },
  },
];

const tools = [{ functionDeclarations }];

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// حدود للطلب عشان محدش يستهلك حصة المساعد برسايل ضخمة
const MAX_HISTORY = 20;
const requestSchema = z.object({
  locale: z.string().max(5).optional(),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().transform((text) => text.slice(0, 4000)),
      }),
    )
    .min(1)
    .max(500),
});

function classifyError(err: unknown) {
  const { status, message = "" } = (err ?? {}) as {
    status?: number;
    message?: string;
  };
  return {
    isOverloaded: status === 503 || message.includes("UNAVAILABLE"),
    isQuotaExceeded: status === 429 || message.includes("RESOURCE_EXHAUSTED"),
    // سبب العطل من غير أي تفاصيل سرية، عشان يتعرف من رد الـ API
    reason: !ai
      ? "missing_key"
      : /API[_ ]KEY/i.test(message)
        ? "invalid_key"
        : `gemini_${status ?? "unreachable"}`,
  };
}

async function generateWithRetry(
  client: GoogleGenAI,
  contents: Content[],
  systemPrompt: string,
  retries = 3,
) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await client.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents,
        config: { systemInstruction: systemPrompt, tools },
      });
    } catch (err) {
      const { isOverloaded, isQuotaExceeded } = classifyError(err);

      if (isQuotaExceeded) throw err;
      if (isOverloaded && attempt < retries) {
        await wait(attempt * 1000);
        continue;
      }
      throw err;
    }
  }
  throw new Error("Failed after retries");
}

const ERROR_MESSAGES: Record<string, { quota: string; overloaded: string; generic: string }> = {
  ar: {
    quota: "خلصت الحصة المجانية اليومية للمساعد، جرب تاني بكرة 🙏",
    overloaded: "الخدمة مزدحمة شوية دلوقتي، جرب تاني بعد لحظات 🙏",
    generic: "حصل خطأ في المساعد، جرب تاني",
  },
  en: {
    quota: "The assistant's daily free quota is used up, please try again tomorrow 🙏",
    overloaded: "The service is a bit busy right now, please try again in a moment 🙏",
    generic: "Something went wrong with the assistant, please try again",
  },
  de: {
    quota: "Das tägliche Freikontingent des Assistenten ist aufgebraucht, bitte versuch es morgen noch mal 🙏",
    overloaded: "Der Dienst ist gerade etwas ausgelastet, bitte versuch es gleich noch mal 🙏",
    generic: "Beim Assistenten ist ein Fehler aufgetreten, bitte versuch es noch mal",
  },
  ru: {
    quota: "Дневная бесплатная квота ассистента исчерпана, попробуйте завтра 🙏",
    overloaded: "Сервис сейчас немного перегружен, попробуйте через минуту 🙏",
    generic: "Произошла ошибка ассистента, попробуйте ещё раз",
  },
  uk: {
    quota: "Денну безкоштовну квоту асистента вичерпано, спробуйте завтра 🙏",
    overloaded: "Сервіс зараз трохи перевантажений, спробуйте за хвилину 🙏",
    generic: "Сталася помилка асистента, спробуйте ще раз",
  },
  es: {
    quota: "Se agotó la cuota gratuita diaria del asistente, inténtalo mañana 🙏",
    overloaded: "El servicio está algo saturado ahora mismo, inténtalo en un momento 🙏",
    generic: "Ocurrió un error con el asistente, inténtalo de nuevo",
  },
  pl: {
    quota: "Dzienny darmowy limit asystenta został wyczerpany, spróbuj ponownie jutro 🙏",
    overloaded: "Usługa jest teraz trochę przeciążona, spróbuj za chwilę 🙏",
    generic: "Wystąpił błąd asystenta, spróbuj ponownie",
  },
};

export async function POST(req: NextRequest) {
  let locale = "ar";
  try {
    const parsed = requestSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { text: ERROR_MESSAGES.ar.generic, functionCalls: [] },
        { status: 400 },
      );
    }
    locale = parsed.data.locale ?? "ar";
    const recent = parsed.data.messages
      .filter((m) => m.content.trim())
      .slice(-MAX_HISTORY);
    // Gemini لازم المحادثة تبدأ برسالة من المستخدم
    const messages = recent.slice(recent.findIndex((m) => m.role === "user"));

    // ← بندوّر على آخر رسالة من المستخدم (مش من الموديل) ونحدد لغتها فعليًا
    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")
        ?.content ?? "";
    const resolvedLocale = detectLocaleFromText(lastUserMessage, locale);

    const systemPrompt = buildSystemPrompt(resolvedLocale);

    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    if (!ai) throw new Error("GEMINI_API_KEY is missing");

    const response = await generateWithRetry(ai, contents, systemPrompt);

    return NextResponse.json({
      text: response.text ?? "",
      functionCalls: response.functionCalls ?? [],
    });
  } catch (err) {
    console.error("Gemini API error:", err);
    const { isOverloaded, isQuotaExceeded, reason } = classifyError(err);

    const messages = ERROR_MESSAGES[locale] ?? ERROR_MESSAGES.ar;

    return NextResponse.json(
      {
        text: isQuotaExceeded
          ? messages.quota
          : isOverloaded
            ? messages.overloaded
            : messages.generic,
        functionCalls: [],
        failed: reason,
      },
      { status: 200 },
    );
  }
}