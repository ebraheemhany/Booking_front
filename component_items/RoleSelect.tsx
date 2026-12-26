// component_items/RoleSelect.tsx
"use client";

import { useTranslations } from "next-intl";
import { Building2, User } from "lucide-react";

type Role = "customer" | "owner";

const options: { value: Role; icon: React.ElementType }[] = [
  { value: "customer", icon: User },
  { value: "owner", icon: Building2 },
];

interface RoleSelectProps {
  value?: Role;
  onChange: (value: Role) => void;
  error?: string;
}

export function RoleSelect({ value, onChange, error }: RoleSelectProps) {
  const t = useTranslations("Auth");

  return (
    <fieldset className="w-full">
      <legend className="mb-2 text-sm font-medium">{t("accountType")}</legend>

      <div className="grid grid-cols-2 gap-3">
        {options.map(({ value: option, icon: Icon }) => {
          const isSelected = option === value;
          return (
            <label
              key={option}
              className={`flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-colors has-focus-visible:ring-3 has-focus-visible:ring-primary/40 ${
                isSelected
                  ? "border-primary bg-primary/15 text-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              <input
                type="radio"
                name="role"
                value={option}
                checked={isSelected}
                onChange={() => onChange(option)}
                className="sr-only"
              />
              <Icon className="h-4 w-4" />
              {t(option)}
            </label>
          );
        })}
      </div>

      {error && (
        <p className="mt-1.5 text-sm text-destructive">
          {t(`errors.${error}`)}
        </p>
      )}
    </fieldset>
  );
}
