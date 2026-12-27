"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { Sparkles } from "lucide-react";
import { usePathname } from "@/i18n/navigation";

// المحادثة وبيانات السيارات والفنادق اللي بتستخدمها بتتحمّل أول ما حد يفتحها بس
const AiAssistant = dynamic(
  () => import("./AiAssistant").then((mod) => mod.AiAssistant),
  { ssr: false },
);

const EXCLUDED_PATH_SEGMENTS = [
  "/login",
  "/register",
  "/Forget_Password",
  "/verify-email",
  "/reset-password",
];

export function AssistantLauncher() {
  const tCommon = useTranslations("Common");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [wasOpened, setWasOpened] = useState(false);

  if (EXCLUDED_PATH_SEGMENTS.some((segment) => pathname.includes(segment))) {
    return null;
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          aria-label={tCommon("openAssistant")}
          onClick={() => {
            setWasOpened(true);
            setOpen(true);
          }}
          className="print:hidden fixed bottom-4 inset-e-4 z-50 flex h-12 w-12 md:bottom-6 md:inset-e-6 md:h-14 md:w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90"
        >
          <Sparkles className="h-6 w-6" />
        </button>
      )}
      {wasOpened && (
        <AiAssistant open={open} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
