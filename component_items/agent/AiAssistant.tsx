"use client";

import { useRef, useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useDispatch } from "react-redux";
import { useLocale, useTranslations } from "next-intl";
import { Send, Sparkles, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { whatsappUrl } from "@/lib/site";
import { useAiAssistantContext } from "./AiAssistantContext";
import { resolveLocation } from "./resolveLocation";
import { mockCars } from "@/data/mockCars";
import { clampHours, getTripQuote } from "@/lib/pricing";
import { fitsCar } from "@/lib/trip";
import type { CarCardData } from "@/component_items/cars/CarCard";
import { mockHotelDetails } from "@/component_items/hotels/mockHotelDetails";
import type {
  HotelDetails,
  RoomOption,
} from "@/component_items/hotels/HotelCard";
import type { AppDispatch } from "@/store/store";
import { setBookingData } from "@/store/slices/bookingSlice";
import { setStaySearchData } from "@/store/slices/staySearchSlice";

interface Message {
  role: "user" | "assistant";
  content: string;
  /** المساعد ماردّش: اعرض واتساب بداله */
  failed?: boolean;
}

interface CarBookingCriteria {
  tripType: "arrival" | "departure" | "private" | "dailyRental";
  fromLocation?: string;
  toLocation?: string;
  date: string;
  time?: string;
  passengers?: number;
  hours?: number;
  preferredCategory?: string;
  maxBudget?: number;
}

interface ToolArguments extends Partial<CarBookingCriteria> {
  selector?: string;
  path?: string;
}

const hotelList = mockHotelDetails;

// ← مفاتيح الأسئلة المقترحة اللي بتظهر أول ما المستخدم يفتح الشات
const SUGGESTION_KEYS = [
  "diffFastTrackLemozeen",
  "whatIsLemozeen",
  "whatIsFastTrack",
  "bestHotels",
] as const;

interface AiAssistantProps {
  open: boolean;
  onClose: () => void;
}

/** نافذة المحادثة. بتفضل موجودة وهي مقفولة عشان الكلام ما يضيعش */
export function AiAssistant({ open, onClose }: AiAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { handlers } = useAiAssistantContext();
  const lastHotelListRef = useRef<HotelDetails[]>([]);
  const lastRoomListRef = useRef<{
    hotel: HotelDetails | null;
    rooms: RoomOption[];
  }>({ hotel: null, rooms: [] });
  const lastHotelSearchRef = useRef<{
    checkIn?: string;
    checkOut?: string;
    adults?: number;
    children?: number;
  }>({});

  // locale اللي المستخدم شغال عليه دلوقتي في الموقع (من next-intl) — احتياطي بس
  const locale = useLocale();
  const t = useTranslations("aiAssistant");
  const tCommon = useTranslations("Common");
  const tHotels = useTranslations("Hotels");

  // ← منطق حجز العربية، شغال من أي صفحة (مش معتمد على handlers صفحة lemozeen)
  const bookCarGlobally = async (criteria: CarBookingCriteria) => {
    const [pointA, pointB] = await Promise.all([
      resolveLocation(criteria.fromLocation, criteria.tripType === "arrival"),
      resolveLocation(criteria.toLocation, criteria.tripType === "departure"),
    ]);
    const hours = clampHours(criteria.hours);
    const priceOf = (car: CarCardData) =>
      getTripQuote(car, { tripType: criteria.tripType, pointA, pointB, hours })
        .total;

    let candidates = mockCars.filter((c) =>
      fitsCar(c.specs, criteria.passengers ?? 1, 0),
    );

    if (criteria.preferredCategory) {
      candidates = candidates.filter(
        (c) => c.specs.category === criteria.preferredCategory,
      );
    }

    if (criteria.maxBudget) {
      candidates = candidates.filter((c) => priceOf(c) <= criteria.maxBudget!);
    }

    if (candidates.length === 0) {
      return t("tool.noCarMatch");
    }

    const chosenCar = candidates.reduce((cheapest, current) =>
      priceOf(current) < priceOf(cheapest) ? current : cheapest,
    );

    dispatch(
      setBookingData({
        source: "agent",
        tripType: criteria.tripType,
        pickup: pointA,
        dropoff: pointB,
        date: criteria.date,
        time: criteria.time ?? "",
        passengers: criteria.passengers ?? 1,
        luggage: 0,
        hours,
        selectedCar: chosenCar,
      }),
    );

    router.push(`/feature/lemozeen/${chosenCar.specs.id}/booking`);

    return t("tool.carChosen", { carName: chosenCar.specs.name.ar });
  };

  const recommendHotelsGlobally = (criteria: {
    destination: string;
    checkIn: string;
    checkOut: string;
    adults?: number;
    children?: number;
    minStars?: number;
    maxBudget?: number;
  }) => {
    let candidates = hotelList.filter(
      (hotel) =>
        hotel.location.ar.includes(criteria.destination) ||
        hotel.location.en
          .toLowerCase()
          .includes(criteria.destination.toLowerCase()),
    );

    if (candidates.length === 0) candidates = hotelList;
    if (criteria.minStars) {
      candidates = candidates.filter(
        (hotel) => hotel.stars >= criteria.minStars!,
      );
    }
    if (criteria.maxBudget) {
      candidates = candidates.filter(
        (hotel) => hotel.pricePerNight <= criteria.maxBudget!,
      );
    }

    if (candidates.length === 0) {
      lastHotelListRef.current = [];
      return "معلش، مفيش فنادق مطابقة للمعايير دي دلوقتي 😕";
    }

    lastHotelListRef.current = candidates;
    lastHotelSearchRef.current = criteria;
    const listText = candidates
      .map(
        (hotel, index) =>
          `${index + 1}. ${hotel.name.ar} — ${hotel.location.ar} — ${"★".repeat(hotel.stars)} — ${hotel.pricePerNight} جنيه/الليلة`,
      )
      .join("\n");

    return `لقيتلك دول:\n${listText}\n\nاختار رقم الفندق أو قولّي اسمه`;
  };

  const selectHotelGlobally = (selector: string) => {
    const list = lastHotelListRef.current;
    if (list.length === 0) return "محتاج تدور على فنادق الأول قبل ما تختار 🙂";

    const index = parseInt(selector.trim(), 10);
    const hotel =
      (Number.isNaN(index) ? undefined : list[index - 1]) ??
      list.find(
        (item) =>
          item.name.ar.includes(selector) ||
          item.name.en.toLowerCase().includes(selector.toLowerCase()),
      );

    if (!hotel)
      return "معرفتش أحدد الفندق ده، جرب تكتب رقمه من القائمة اللي فاتت";

    lastRoomListRef.current = { hotel, rooms: hotel.rooms };
    const roomsText = hotel.rooms
      .map(
        (room, roomIndex) =>
          `${roomIndex + 1}. ${room.name.ar} — ${room.sizeSqm} م² — يتسع لـ ${room.maxGuests} — ${room.basePrice} جنيه/الليلة`,
      )
      .join("\n");

    return `${hotel.name.ar} — الغرف المتاحة:\n${roomsText}\n\nاختار رقم الغرفة أو قولّي اسمها`;
  };

  const selectRoomGlobally = (selector: string) => {
    const { hotel, rooms } = lastRoomListRef.current;
    if (!hotel || rooms.length === 0)
      return "محتاج تختار فندق الأول قبل ما تختار غرفة 🙂";

    const index = parseInt(selector.trim(), 10);
    const room =
      (Number.isNaN(index) ? undefined : rooms[index - 1]) ??
      rooms.find(
        (item) =>
          item.name.ar.includes(selector) ||
          item.name.en.toLowerCase().includes(selector.toLowerCase()),
      );

    if (!room)
      return "معرفتش أحدد الغرفة دي، جرب تكتب رقمها من القائمة اللي فاتت";

    const criteria = lastHotelSearchRef.current;
    dispatch(
      setStaySearchData({
        destination: { key: hotel.locationKey, label: hotel.location.ar },
        checkIn: criteria.checkIn ?? null,
        checkOut: criteria.checkOut ?? null,
        adults: criteria.adults ?? 2,
        children: criteria.children ?? 0,
      }),
    );
    router.push(`/feature/stays/${hotel.id}/checkOut?roomId=${room.id}`);

    return `تمام، اخترت ${room.name.ar} في ${hotel.name.ar} — راجع بياناتك في صفحة تأكيد الحجز وكمّل من هناك`;
  };

  const executeTool = async (
    toolName: string,
    args: ToolArguments,
  ): Promise<string> => {
    switch (toolName) {
      case "fill_trip_search":
        // ده لسه محتاج تكون واقف في صفحة lemozeen (بيملأ فورم على الشاشة فعليًا)
        await handlers.onFillTripSearch?.(args);
        return handlers.onFillTripSearch
          ? t("tool.tripFilled")
          : t("tool.pageOnly", { page: t("pages.carBooking") });

      case "navigate_to_page":
        if (!args.path) return t("tool.done");
        router.push(args.path);
        return t("tool.navigated");

      case "book_car":
        // ← بقى شغال من أي صفحة في الموقع
        if (
          !args.tripType ||
          !args.fromLocation ||
          !args.toLocation ||
          !args.date
        ) {
          return t("tool.done");
        }
        return await bookCarGlobally(args as CarBookingCriteria);

      case "recommend_hotels": {
        return recommendHotelsGlobally(
          args as Parameters<typeof recommendHotelsGlobally>[0],
        );
      }

      case "select_hotel": {
        if (!args.selector) return t("tool.done");
        return selectHotelGlobally(args.selector);
      }

      case "select_room": {
        if (!args.selector) return t("tool.done");
        return selectRoomGlobally(args.selector);
      }

      default:
        return t("tool.done");
    }
  };

  // ← بقت تقبل نص جاهز اختياري، عشان أسئلة الاقتراحات تقدر تبعت من غير ما تعدي على input
  const sendMessage = async (overrideText?: string) => {
    const textToSend = overrideText ?? input;
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: textToSend };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // الباك إند يستخدم ده كاحتياطي فقط لأول رسالة في المحادثة
          locale,
          messages: newMessages
            .filter((m) => !m.failed)
            .map((m) => ({
              role: m.role,
              content: m.content,
            })),
        }),
      });

      const data = await res.json();
      let replyText = data.text ?? "";

      if (data.functionCalls?.length) {
        for (const call of data.functionCalls) {
          const result = await executeTool(call.name, call.args);
          replyText += (replyText ? "\n\n" : "") + result;
        }
      }

      setMessages([
        ...newMessages,
        { role: "assistant", content: replyText, failed: Boolean(data.failed) },
      ]);
    } catch (err) {
      console.error("Request failed:", err);
      setMessages([
        ...newMessages,
        { role: "assistant", content: t("connectionError"), failed: true },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // ← الضغط على سؤال مقترح بيبعته فورًا زي ما لو المستخدم كتبه وضغط إرسال
  const handleSuggestionClick = (question: string) => {
    sendMessage(question);
  };

  if (!open) return null;

  return (
    <div className="print:hidden fixed bottom-4 inset-x-4 z-50 flex h-[min(70dvh,31rem)] w-auto flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:inset-x-auto sm:bottom-6 sm:inset-e-6 sm:h-125 sm:w-96">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <p className="flex items-center gap-2 text-sm font-bold text-foreground">
          <Sparkles className="h-4 w-4 text-brand" />
          {t("title")}
        </p>
        <button
          type="button"
          aria-label={tCommon("close")}
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
        >
          <X className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {/* ← الأسئلة المقترحة، بتظهر بس أول ما الشات يكون فاضي */}
        {messages.length === 0 && !isLoading && (
          <div className="flex h-full flex-col justify-end gap-2 pb-1">
            <p className="mb-1 text-xs text-muted-foreground">
              {t("suggestions.title")}
            </p>
            {SUGGESTION_KEYS.map((key) => {
              const question = t(`suggestions.${key}`);
              return (
                <button
                  key={key}
                  onClick={() => handleSuggestionClick(question)}
                  className="rounded-xl border border-border bg-muted px-3 py-2 text-start text-sm text-foreground/85 transition-colors hover:border-primary/40 hover:bg-muted hover:text-foreground"
                >
                  {question}
                </button>
              );
            })}
          </div>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[90%] rounded-xl px-3 py-2 text-sm whitespace-pre-line ${
              m.role === "user"
                ? "ms-auto bg-primary text-primary-foreground"
                : "bg-muted text-foreground"
            }`}
          >
            {m.content}
            {m.failed && (
              <a
                href={whatsappUrl(messages[i - 1]?.content)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center gap-2 font-semibold text-brand underline-offset-4 hover:underline"
              >
                <FaWhatsapp className="h-4 w-4 shrink-0" />
                {tHotels("contactConcierge")}
              </a>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex w-fit items-center gap-1 rounded-xl bg-muted px-4 py-3">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground [animation-delay:-0.3s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground [animation-delay:-0.15s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground" />
          </div>
        )}
      </div>

      <div className="flex items-end gap-2 border-t border-border p-3">
        <textarea
          maxLength={2000}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          placeholder={t("inputPlaceholder")}
          rows={1}
          className="max-h-32 flex-1 resize-none overflow-y-auto rounded-lg bg-muted px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          onInput={(e) => {
            const el = e.currentTarget;
            el.style.height = "auto";
            el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
          }}
        />
        <button
          type="button"
          aria-label={tCommon("send")}
          disabled={isLoading || !input.trim()}
          onClick={() => sendMessage()}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
