"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

const CURRENCY_COOKIE = "currency";
const DEFAULT_CURRENCY = "EGP";

interface CurrencyContextValue {
  currency: string;
  setCurrency: (currency: string) => void;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: DEFAULT_CURRENCY,
  setCurrency: () => {},
});

// العملة المختارة محفوظة في كوكي، والقيمة دي بتغطي لو الكوكيز مقفولة
let selected: string | null = null;
const listeners = new Set<() => void>();

function readCurrency(): string {
  if (selected) return selected;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${CURRENCY_COOKIE}=([^;]+)`),
  );
  return match?.[1] ?? DEFAULT_CURRENCY;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function setCurrency(newCurrency: string) {
  selected = newCurrency;
  document.cookie = `${CURRENCY_COOKIE}=${newCurrency}; path=/; max-age=31536000; samesite=lax`;
  listeners.forEach((listener) => listener());
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const currency = useSyncExternalStore(
    subscribe,
    readCurrency,
    () => DEFAULT_CURRENCY,
  );

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
