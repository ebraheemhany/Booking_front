"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store, persistor } from "./store";

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // بنقرا localStorage بعد الـ hydration، فالسيرفر يقدر يرندر الصفحة كاملة (SEO)
  // من غير اختلاف بين نسخة السيرفر ونسخة المتصفح.
  useEffect(() => {
    persistor.persist();
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
