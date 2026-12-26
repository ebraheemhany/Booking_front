"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";

type AiTripType = "arrival" | "departure" | "private" | "dailyRental";

export interface AiTripSearch {
  tripType?: AiTripType;
  fromLocation?: string;
  toLocation?: string;
  date?: string;
  time?: string;
  passengers?: number;
  /** ساعات المشوار الخاص */
  hours?: number;
}

export interface AiCarCriteria extends AiTripSearch {
  tripType: AiTripType;
  date: string;
  preferredCategory?: string;
  maxBudget?: number;
}

export interface AiHotelCriteria {
  destination: string;
  checkIn: string;
  checkOut: string;
  adults?: number;
  children?: number;
  minStars?: number;
  maxBudget?: number;
}

interface BookResult {
  success: boolean;
  message: string;
}

export interface AiHandlers {
  onFillTripSearch?: (data: AiTripSearch) => void | Promise<void>;
  onBookCar?: (
    criteria: AiCarCriteria,
  ) => BookResult | Promise<BookResult>;
  onRecommendHotels?: (
    criteria: AiHotelCriteria,
  ) => string | Promise<string>;
  onSelectHotel?: (selector: string) => string | Promise<string>;
  onSelectRoom?: (selector: string) => string | Promise<string>;
}

interface AiAssistantContextValue {
  handlers: AiHandlers;
  setHandlers: (handlers: AiHandlers) => void;
}

const AiAssistantContext = createContext<AiAssistantContextValue | null>(null);

export function AiAssistantProvider({ children }: { children: ReactNode }) {
  const [handlers, setHandlersState] = useState<AiHandlers>({});

  const setHandlers = useCallback((newHandlers: AiHandlers) => {
    setHandlersState(newHandlers);
  }, []);

  return (
    <AiAssistantContext.Provider value={{ handlers, setHandlers }}>
      {children}
    </AiAssistantContext.Provider>
  );
}

export function useAiAssistantContext() {
  const ctx = useContext(AiAssistantContext);
  if (!ctx) {
    throw new Error(
      "useAiAssistantContext must be used inside AiAssistantProvider",
    );
  }
  return ctx;
}

/**
 * هوك تستخدمه أي صفحة عندها منطق خاص (lemozeen، stays...)
 * عشان تسجّل الـ handlers بتاعتها للمساعد العام، وتشيلها تلقائيًا
 * لما المستخدم يسيب الصفحة.
 */
export function useRegisterAiHandlers(handlers: AiHandlers) {
  const { setHandlers } = useAiAssistantContext();

  useEffect(() => {
    setHandlers(handlers);
    return () => setHandlers({});
    // الـ handlers بتستخدم setState و refs بس، فأول نسخة منها كفاية
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
