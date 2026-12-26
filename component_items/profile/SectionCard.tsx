export const inputClass =
  "h-11 w-full rounded-lg border border-border bg-muted px-3 text-sm outline-none transition-colors focus:border-primary";

export const sectionActionClass =
  "flex min-h-9 items-center gap-1.5 text-sm font-semibold text-brand hover:underline";

export function SectionCard({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <div className="mb-4 flex min-h-9 items-center justify-between gap-3">
        <h2 className="font-bold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
