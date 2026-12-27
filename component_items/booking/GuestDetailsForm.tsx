"use client";

import { useTranslations } from "next-intl";
import { invalidGuestFields } from "@/lib/guest";
import { PhoneCodeSelect } from "./PhoneCodeSelect";
import { CountryPicker } from "./CountryPicker";

export interface GuestDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  countryCode: string;
  country: string | null;
}

interface GuestDetailsFormProps {
  value: GuestDetails;
  onChange: (value: GuestDetails) => void;
  /** بعد محاولة التأكيد: علّم على الحقول الناقصة */
  showErrors?: boolean;
}

const fields = [
  { key: "firstName", type: "text", autoComplete: "given-name" },
  { key: "lastName", type: "text", autoComplete: "family-name" },
  { key: "email", type: "email", autoComplete: "email" },
  { key: "phone", type: "tel", autoComplete: "tel-national" },
] as const;

export function GuestDetailsForm({
  value,
  onChange,
  showErrors = false,
}: GuestDetailsFormProps) {
  const t = useTranslations("Checkout");
  const invalid = showErrors ? invalidGuestFields(value) : [];

  const update = (patch: Partial<GuestDetails>) =>
    onChange({ ...value, ...patch });

  return (
    <section className="rounded-3xl border border-border bg-card p-4 sm:p-6">
      <h2 className="text-2xl">{t("guestDetailsTitle")}</h2>
      <p className="mt-1 text-muted-foreground">{t("guestDetailsSubtitle")}</p>

      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {fields.map(({ key, type, autoComplete }) => {
          const isInvalid = invalid.includes(key);
          return (
            <div
              key={key}
              className={`flex min-h-18 items-stretch rounded-2xl bg-muted ring-inset focus-within:ring-2 focus-within:ring-gold ${
                isInvalid ? "ring-2 ring-destructive" : ""
              }`}
            >
              {key === "phone" && (
                <PhoneCodeSelect
                  plain
                  value={value.countryCode}
                  onChange={(countryCode) => update({ countryCode })}
                />
              )}
              <label className="flex min-w-0 flex-1 cursor-text flex-col justify-center px-4 py-2.5">
                <span
                  className={`text-sm ${
                    isInvalid
                      ? "font-semibold text-destructive"
                      : "text-muted-foreground"
                  }`}
                >
                  {t(key)}
                </span>
                <input
                  id={`guest-${key}`}
                  type={type}
                  autoComplete={autoComplete}
                  // اتجاه لاتيني للبريد والرقم، بس محاذاتهم مع باقي الحقول
                  dir={type === "text" ? undefined : "ltr"}
                  placeholder={t(`${key}Placeholder`)}
                  value={value[key]}
                  aria-invalid={isInvalid}
                  onChange={(e) => update({ [key]: e.target.value })}
                  className="w-full min-w-0 bg-transparent font-semibold outline-hidden placeholder:font-normal placeholder:text-muted-foreground/70 rtl:text-right"
                />
              </label>
            </div>
          );
        })}
        <div className="sm:col-span-2">
          <CountryPicker
            value={value.country}
            onChange={(country) => update({ country })}
          />
        </div>
      </div>
    </section>
  );
}
