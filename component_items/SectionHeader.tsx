interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  action?: React.ReactNode;
}

/** عنوان موحد لأقسام الصفحة الرئيسية */
export function SectionHeader({ eyebrow, title, action }: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
      <div>
        {eyebrow && (
          <p className="mb-2 text-sm font-semibold text-brand">{eyebrow}</p>
        )}
        <h2 className="text-2xl font-bold leading-tight md:text-4xl">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}
