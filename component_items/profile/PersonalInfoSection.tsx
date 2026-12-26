"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useDispatch, useSelector } from "react-redux";
import { Pencil } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CountryPicker } from "@/component_items/booking/CountryPicker";
import { PhoneCodeSelect } from "@/component_items/booking/PhoneCodeSelect";
import { getCountryName } from "@/lib/country";
import { toDigits } from "@/lib/digits";
import { formatDate } from "@/lib/format";
import { formatPhone } from "@/lib/guest";
import { updateInfo, type ProfileInfo } from "@/store/slices/profileSlice";
import type { AppDispatch, RootState } from "@/store/store";
import { inputClass, SectionCard, sectionActionClass } from "./SectionCard";

function EditForm({
  info,
  onDone,
}: {
  info: ProfileInfo;
  onDone: () => void;
}) {
  const t = useTranslations("Profile");
  const tCheckout = useTranslations("Checkout");
  const tCommon = useTranslations("Common");
  const dispatch = useDispatch<AppDispatch>();
  const [draft, setDraft] = useState(info);

  const update = (patch: Partial<ProfileInfo>) =>
    setDraft((prev) => ({ ...prev, ...patch }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(
      updateInfo({
        ...draft,
        firstName: draft.firstName.trim(),
        lastName: draft.lastName.trim(),
        email: draft.email.trim(),
        phone: toDigits(draft.phone),
      }),
    );
    toast.success(t("saved"));
    onDone();
  };

  const textFields = [
    { key: "firstName", label: tCheckout("firstName"), auto: "given-name" },
    { key: "lastName", label: tCheckout("lastName"), auto: "family-name" },
  ] as const;

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {textFields.map(({ key, label, auto }) => (
          <label key={key} className="block text-xs text-muted-foreground">
            <span className="mb-1.5 block">{label}</span>
            <input
              required
              autoComplete={auto}
              value={draft[key]}
              onChange={(e) => update({ [key]: e.target.value })}
              className={`${inputClass} text-foreground`}
            />
          </label>
        ))}
        <label className="block text-xs text-muted-foreground">
          <span className="mb-1.5 block">{tCheckout("email")}</span>
          <input
            required
            type="email"
            dir="ltr"
            autoComplete="email"
            value={draft.email}
            onChange={(e) => update({ email: e.target.value })}
            className={`${inputClass} text-foreground`}
          />
        </label>
        <div>
          <label
            htmlFor="profile-phone"
            className="mb-1.5 block text-xs text-muted-foreground"
          >
            {tCheckout("phone")}
          </label>
          <div className="flex gap-2">
            <PhoneCodeSelect
              value={draft.countryCode}
              onChange={(countryCode) => update({ countryCode })}
            />
            <input
              id="profile-phone"
              type="tel"
              dir="ltr"
              autoComplete="tel-national"
              value={draft.phone}
              onChange={(e) => update({ phone: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>
        <label className="block text-xs text-muted-foreground">
          <span className="mb-1.5 block">{t("birthDate")}</span>
          <input
            type="date"
            autoComplete="bday"
            max={new Date().toISOString().slice(0, 10)}
            value={draft.birthDate}
            onChange={(e) => update({ birthDate: e.target.value })}
            className={`${inputClass} text-foreground`}
          />
        </label>
        <div className="self-end">
          <CountryPicker
            value={draft.country}
            onChange={(country) => update({ country })}
          />
        </div>
      </div>
      <div className="mt-5 flex justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          className="h-10 px-5"
          onClick={onDone}
        >
          {tCommon("cancel")}
        </Button>
        <Button type="submit" className="h-10 px-6 font-bold">
          {t("save")}
        </Button>
      </div>
    </form>
  );
}

export function PersonalInfoSection() {
  const t = useTranslations("Profile");
  const tCheckout = useTranslations("Checkout");
  const locale = useLocale();
  const info = useSelector((state: RootState) => state.profile.info);
  const [editing, setEditing] = useState(false);

  const fields = [
    {
      label: t("fullName"),
      value: `${info.firstName} ${info.lastName}`.trim(),
    },
    { label: tCheckout("email"), value: info.email, ltr: true },
    {
      label: tCheckout("phone"),
      value: info.phone && formatPhone(info.countryCode, info.phone),
      ltr: true,
    },
    {
      label: t("birthDate"),
      value: info.birthDate && formatDate(new Date(info.birthDate), locale),
    },
    {
      label: tCheckout("country"),
      value: info.country && getCountryName(info.country, locale),
    },
  ];

  return (
    <SectionCard
      title={t("personalTitle")}
      action={
        !editing && (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className={sectionActionClass}
          >
            <Pencil className="h-3.5 w-3.5" />
            {t("edit")}
          </button>
        )
      }
    >
      {editing ? (
        <EditForm info={info} onDone={() => setEditing(false)} />
      ) : (
        <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
          {fields.map(({ label, value, ltr }) => (
            <div key={label} className="min-w-0">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-1 break-words text-sm font-semibold">
                {value ? (
                  <bdi dir={ltr ? "ltr" : undefined}>{value}</bdi>
                ) : (
                  <span className="font-normal text-muted-foreground">
                    {t("notAdded")}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </SectionCard>
  );
}
