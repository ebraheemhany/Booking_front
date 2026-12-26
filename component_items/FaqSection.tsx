"use client";

import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const questionKeys = [
  "howToBook",
  "aiTripPlanner",
  "airportPickup",
  "carClasses",
  "hireDriver",
  "englishDrivers",
  "flightTickets",
  "northCoastTrips",
  "trustScore",
  "arabicSupport",
] as const;

export function FaqSection() {
  const t = useTranslations("FaqSection");

  // نقسم الأسئلة على عمودين بالتساوي
  const half = Math.ceil(questionKeys.length / 2);
  const columns = [questionKeys.slice(0, half), questionKeys.slice(half)];

  return (
    <section className="container-page py-16 md:py-24">
      <SectionHeader title={t("title")} />

      <div className="grid items-start gap-x-6 md:grid-cols-2">
        {columns.map((column, colIndex) => (
          <Accordion key={colIndex}>
            {column.map((key) => (
              <AccordionItem
                key={key}
                value={key}
                className="border-b border-border"
              >
                <AccordionTrigger className="group items-center gap-4 rounded-none py-5 text-start text-base font-semibold hover:text-brand hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden">
                  <span className="flex-1">{t(`questions.${key}.q`)}</span>
                  <Plus className="h-5 w-5 shrink-0 text-brand transition-transform duration-200 group-aria-expanded:rotate-45" />
                </AccordionTrigger>
                <AccordionContent className="pb-5 pe-9 text-base leading-relaxed text-muted-foreground">
                  {t(`questions.${key}.a`)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ))}
      </div>
    </section>
  );
}
