"use client";

import type { ReactNode } from "react";
import { PersistGate } from "redux-persist/integration/react";
import { PageSkeleton } from "@/component_items/PageSkeleton";
import { persistor } from "./store";

interface PersistedGateProps {
  children: ReactNode;
  /** بيظهر لحد ما البيانات المحفوظة تتقري */
  fallback?: ReactNode;
}

/** للصفحات اللي محتاجة بيانات الحجز المحفوظة قبل ما تترسم (مثلاً بعد refresh) */
export function PersistedGate({
  children,
  fallback = <PageSkeleton />,
}: PersistedGateProps) {
  return (
    <PersistGate loading={fallback} persistor={persistor}>
      {children}
    </PersistGate>
  );
}
