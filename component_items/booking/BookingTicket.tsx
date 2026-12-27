import type { ReactNode } from "react";

/** خط القص بين جزئي التذكرة */
export const TicketCut = () => (
  <div
    aria-hidden="true"
    className="relative mx-6 border-t-2 border-dashed border-gold/50 before:absolute before:-start-9 before:-top-3 before:h-6 before:w-6 before:rounded-full before:bg-background after:absolute after:-end-9 after:-top-3 after:h-6 after:w-6 after:rounded-full after:bg-background"
  />
);

/** تذكرة الحجز: التفاصيل فوق خط القص، والسعر والتأكيد تحته */
export function BookingTicket({
  children,
  footer,
}: {
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <aside className="overflow-clip rounded-3xl bg-night text-white dark:bg-card">
      <div className="p-5 sm:p-6">{children}</div>
      <TicketCut />
      <div className="space-y-5 p-5 sm:p-6">{footer}</div>
    </aside>
  );
}

export const ticketButtonClass =
  "flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-gold px-6 text-lg font-semibold text-night transition-opacity hover:opacity-90 disabled:pointer-events-none disabled:opacity-50";
