"use client";

import { forwardRef, useState, InputHTMLAttributes } from "react";
import { useTranslations } from "next-intl";
import { Eye, EyeOff } from "lucide-react";

type FormInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  /** مفتاح ترجمة من Auth.errors */
  error?: string;
};

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, name, type, error, ...rest }, ref) => {
    const t = useTranslations("Auth");
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";
    const inputType = isPassword && showPassword ? "text" : type;
    const errorId = error ? `${name}-error` : undefined;

    return (
      <div className="w-full">
        <label htmlFor={name} className="mb-2 block text-sm font-medium">
          {label}
        </label>

        <div className="relative">
          <input
            {...rest}
            id={name}
            name={name}
            type={inputType}
            ref={ref}
            aria-invalid={Boolean(error)}
            aria-describedby={errorId}
            className={`h-12 w-full rounded-lg border bg-card px-4 outline-none transition-shadow focus:border-primary focus:ring-3 focus:ring-primary/25 ${
              isPassword ? "pe-12" : ""
            } ${error ? "border-destructive" : "border-border"}`}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? t("hidePassword") : t("showPassword")}
              className="absolute end-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>

        {error && (
          <p id={errorId} className="mt-1.5 text-sm text-destructive">
            {t(`errors.${error}`)}
          </p>
        )}
      </div>
    );
  },
);

FormInput.displayName = "FormInput";
