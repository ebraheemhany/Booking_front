"use client";

import { useTranslations } from "next-intl";
import { User, Mail, Phone, Globe } from "lucide-react";
import { Input } from "@/components/ui/input";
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
}

function FieldLabel({
  icon: Icon,
  htmlFor,
  children,
}: {
  icon: React.ElementType;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-muted-foreground"
    >
      <Icon className="h-3.5 w-3.5 text-brand" />
      {children}
    </label>
  );
}

export function GuestDetailsForm({ value, onChange }: GuestDetailsFormProps) {
  const t = useTranslations("Checkout");

  const update = (patch: Partial<GuestDetails>) =>
    onChange({ ...value, ...patch });

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-foreground">
          {t("guestDetailsTitle")}
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          {t("guestDetailsSubtitle")}
        </p>
      </div>

      {/* الاسم */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <FieldLabel icon={User} htmlFor="guest-first-name">
            {t("firstName")}
          </FieldLabel>
          <Input
            id="guest-first-name"
            autoComplete="given-name"
            placeholder={t("firstNamePlaceholder")}
            value={value.firstName}
            onChange={(e) => update({ firstName: e.target.value })}
            className="h-11 border-border bg-muted text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary/40 focus-visible:ring-primary/25"
          />
        </div>
        <div>
          <FieldLabel icon={User} htmlFor="guest-last-name">
            {t("lastName")}
          </FieldLabel>
          <Input
            id="guest-last-name"
            autoComplete="family-name"
            placeholder={t("lastNamePlaceholder")}
            value={value.lastName}
            onChange={(e) => update({ lastName: e.target.value })}
            className="h-11 border-border bg-muted text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary/40 focus-visible:ring-primary/25"
          />
        </div>
      </div>

      {/* فاصل خفيف */}
      <div className="my-5 border-t border-border" />

      {/* البريد والهاتف */}
      <div className="grid grid-cols-1 gap-4">
        <div>
          <FieldLabel icon={Mail} htmlFor="guest-email">
            {t("email")}
          </FieldLabel>
          <Input
            id="guest-email"
            autoComplete="email"
            dir="ltr"
            type="email"
            placeholder={t("emailPlaceholder")}
            value={value.email}
            onChange={(e) => update({ email: e.target.value })}
            className="h-11 border-border bg-muted text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary/40 focus-visible:ring-primary/25"
          />
          <p className="mt-1.5 text-[11px] text-muted-foreground/70">{t("emailHint")}</p>
        </div>

        <div>
          <FieldLabel icon={Phone} htmlFor="guest-phone">
            {t("phone")}
          </FieldLabel>
          <div className="flex gap-2">
            <PhoneCodeSelect
              value={value.countryCode}
              onChange={(countryCode) => update({ countryCode })}
            />
            <Input
              id="guest-phone"
              type="tel"
              autoComplete="tel-national"
              dir="ltr"
              placeholder={t("phonePlaceholder")}
              value={value.phone}
              onChange={(e) => update({ phone: e.target.value })}
              className="h-11 flex-1 border-border bg-muted text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary/40 focus-visible:ring-primary/25"
            />
          </div>
        </div>

        {/* الدولة */}
        <div>
          <FieldLabel icon={Globe}>{t("country")}</FieldLabel>
          <CountryPicker
            value={value.country}
            onChange={(country) => update({ country })}
          />
        </div>
      </div>
    </div>
  );
}
