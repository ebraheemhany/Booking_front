"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useDispatch, useSelector } from "react-redux";
import { MapPin, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  LocationPicker,
  type LocationValue,
} from "@/component_items/search/LocationPicker";
import { addAddress, removeAddress } from "@/store/slices/profileSlice";
import type { AppDispatch, RootState } from "@/store/store";
import { inputClass, SectionCard, sectionActionClass } from "./SectionCard";

function AddressForm({ onDone }: { onDone: () => void }) {
  const t = useTranslations("Profile");
  const tCommon = useTranslations("Common");
  const dispatch = useDispatch<AppDispatch>();
  const [label, setLabel] = useState("");
  const [location, setLocation] = useState<LocationValue | null>(null);

  const handleSave = () => {
    if (!label.trim() || !location) return;
    dispatch(
      addAddress({ id: crypto.randomUUID(), label: label.trim(), location }),
    );
    onDone();
  };

  return (
    <div className="mb-3 space-y-3 rounded-xl border border-border p-4">
      <div>
        <label
          htmlFor="address-label"
          className="mb-1.5 block text-xs text-muted-foreground"
        >
          {t("addressName")}
        </label>
        <input
          id="address-label"
          value={label}
          maxLength={40}
          onChange={(e) => setLabel(e.target.value)}
          className={inputClass}
        />
        <div className="mt-2 flex gap-2">
          {(["home", "work"] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={label === t(key)}
              onClick={() => setLabel(t(key))}
              className="h-8 rounded-full border border-border px-3 text-xs transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary/15"
            >
              {t(key)}
            </button>
          ))}
        </div>
      </div>
      <div className="flex rounded-lg border border-border">
        <LocationPicker
          value={location}
          onChange={setLocation}
          label={t("addressPlace")}
        />
      </div>
      <div className="flex justify-end gap-3">
        <Button variant="outline" className="h-10 px-5" onClick={onDone}>
          {tCommon("cancel")}
        </Button>
        <Button
          className="h-10 px-6 font-bold"
          disabled={!label.trim() || !location}
          onClick={handleSave}
        >
          {t("save")}
        </Button>
      </div>
    </div>
  );
}

export function AddressesSection() {
  const t = useTranslations("Profile");
  const dispatch = useDispatch<AppDispatch>();
  const addresses = useSelector((state: RootState) => state.profile.addresses);
  const [adding, setAdding] = useState(false);

  return (
    <SectionCard
      title={t("addressesTitle")}
      action={
        !adding && (
          <button
            type="button"
            onClick={() => setAdding(true)}
            className={sectionActionClass}
          >
            <Plus className="h-4 w-4" />
            {t("addAddress")}
          </button>
        )
      }
    >
      {adding && <AddressForm onDone={() => setAdding(false)} />}

      {addresses.length === 0 ? (
        !adding && (
          <p className="text-sm text-muted-foreground">{t("noAddresses")}</p>
        )
      ) : (
        <ul className="space-y-3">
          {addresses.map(({ id, label, location }) => (
            <li
              key={id}
              className="flex items-center gap-3 rounded-xl bg-muted px-4 py-3"
            >
              <MapPin className="h-4 w-4 shrink-0 text-brand" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{label}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {location.address}
                </p>
              </div>
              <button
                type="button"
                aria-label={t("deleteAddress", { name: label })}
                onClick={() => dispatch(removeAddress(id))}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-destructive transition-colors hover:bg-destructive/10"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
