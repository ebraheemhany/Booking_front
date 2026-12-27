interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

/** عنوان موحد لأقسام الصفحة الرئيسية */
export function SectionHeader({
  title,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 md:mb-14">
      <div className="max-w-2xl">
        <h2 className="text-4xl leading-tight md:text-6xl md:leading-[1.12] rtl:leading-[1.35] rtl:md:leading-[1.3]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground md:text-lg">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
