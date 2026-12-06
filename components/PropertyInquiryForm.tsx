"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import {
  createLeadSchema,
  OCCUPANCY_STATUSES,
  PROPERTY_TYPES,
  type LeadFormValues,
  type LeadParsedValues,
} from "@/lib/validations/lead";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; id: string }
  | { status: "error"; code: "DB_NOT_CONFIGURED" | "RATE_LIMITED" | "GENERIC" };

interface PropertyInquiryFormProps {
  variant?: "full" | "compact";
}

export function PropertyInquiryForm({
  variant = "full",
}: PropertyInquiryFormProps) {
  const t = useTranslations("form");
  const locale = useLocale() as "nl" | "en";
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  const schema = useMemo(
    () =>
      createLeadSchema({
        fullNameRequired: t("validation.fullNameRequired"),
        emailInvalid: t("validation.emailInvalid"),
        phoneRequired: t("validation.phoneRequired"),
        propertyAddressRequired: t("validation.propertyAddressRequired"),
        postalCodeRequired: t("validation.postalCodeRequired"),
        cityRequired: t("validation.cityRequired"),
        propertyTypeRequired: t("validation.propertyTypeRequired"),
        residentialUnitsMin: t("validation.residentialUnitsMin"),
        occupancyStatusRequired: t("validation.occupancyStatusRequired"),
        privacyConsentRequired: t("validation.privacyConsentRequired"),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormValues, unknown, LeadParsedValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      propertyAddress: "",
      postalCode: "",
      city: "",
      propertyType: undefined,
      residentialUnits: 1,
      occupancyStatus: undefined,
      message: "",
      privacyConsent: false,
      locale,
      website: "",
    },
  });

  const onSubmit = async (values: LeadParsedValues) => {
    if (submitState.status === "submitting") return;
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        id?: string;
        code?: string;
      } | null;

      if (response.ok && data?.ok && data.id) {
        setSubmitState({ status: "success", id: data.id });
        reset({
          fullName: "",
          email: "",
          phone: "",
          propertyAddress: "",
          postalCode: "",
          city: "",
          propertyType: undefined,
          residentialUnits: 1,
          occupancyStatus: undefined,
          message: "",
          privacyConsent: false,
          locale,
          website: "",
        });
      } else if (data?.code === "DB_NOT_CONFIGURED") {
        setSubmitState({ status: "error", code: "DB_NOT_CONFIGURED" });
      } else if (data?.code === "RATE_LIMITED" || response.status === 429) {
        setSubmitState({ status: "error", code: "RATE_LIMITED" });
      } else {
        setSubmitState({ status: "error", code: "GENERIC" });
      }
    } catch {
      setSubmitState({ status: "error", code: "GENERIC" });
    }
  };

  if (submitState.status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-sm border border-[#142921]/25 bg-[#FAF8F4] p-8 sm:p-10 shadow-sm"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#0E241C] text-[#F7F5F0]">
            <CheckCircle2 className="h-6 w-6 text-[#C5A46D]" aria-hidden="true" />
          </div>
          <div className="space-y-3">
            <h3 className="font-serif text-2xl font-medium text-[#1E2220]">
              {t("successTitle")}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#525A55]">
              {t("successBody")}{" "}
              <span className="font-mono text-xs sm:text-sm font-semibold text-[#142921] bg-[#EAE5DC] px-2 py-0.5 rounded-[2px]">
                {submitState.id}
              </span>
              .
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setSubmitState({ status: "idle" })}
                className="inline-flex items-center gap-2 rounded-sm border border-[#142921] px-4 py-2 text-sm font-medium text-[#142921] transition-colors hover:bg-[#142921] hover:text-[#F7F5F0] cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>{t("successAction")}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isCompact = variant === "compact";
  const isSubmitting = submitState.status === "submitting";
  const inputBaseClass = isCompact
    ? "w-full rounded-sm border bg-white px-3 py-2 text-xs sm:text-sm text-[#1E2220] placeholder:text-[#88908B] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C5A46D]/40 focus:border-[#142921]"
    : "w-full rounded-sm border bg-white px-3.5 py-2.5 text-sm text-[#1E2220] placeholder:text-[#88908B] transition-colors focus:outline-none focus:ring-2 focus:ring-[#142921]/20 focus:border-[#142921]";

  const labelClass = isCompact
    ? "mb-1 block text-xs font-medium text-[#1E2220]"
    : "mb-1.5 block text-sm font-medium text-[#1E2220]";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={
        isCompact
          ? "rounded-sm border border-[#E2DACD] bg-[#FAF8F4] p-6 sm:p-8 shadow-xl space-y-4"
          : "rounded-sm border border-[#DED8CE] bg-white p-6 sm:p-10 shadow-xs space-y-8"
      }
    >
      {isCompact && (
        <h3 className="font-serif text-2xl font-medium text-[#1E2220]">
          {t("compactTitle")}
        </h3>
      )}

      {/* Hidden honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website-${variant}`}>Website</label>
        <input
          id={`website-${variant}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {submitState.status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-sm border border-red-300 bg-red-50/90 p-3.5 text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <div className="space-y-0.5 text-xs sm:text-sm">
            <p className="font-semibold">
              {submitState.code === "DB_NOT_CONFIGURED"
                ? t("errorConfigTitle")
                : t("errorGenericTitle")}
            </p>
            <p className="text-red-800">
              {submitState.code === "DB_NOT_CONFIGURED"
                ? t("errorConfigBody")
                : submitState.code === "RATE_LIMITED"
                  ? t("errorRateLimit")
                  : t("errorGenericBody")}
            </p>
          </div>
        </div>
      )}

      {/* Row 1: Personal */}
      <div
        className={
          isCompact
            ? "grid grid-cols-1 gap-3 sm:grid-cols-3"
            : "grid grid-cols-1 gap-5 sm:grid-cols-2"
        }
      >
        {!isCompact && (
          <div className="sm:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A7B4F]">
              {t("personalSection")}
            </p>
          </div>
        )}

        <div className={isCompact ? "" : "sm:col-span-2"}>
          <label htmlFor={`fullName-${variant}`} className={labelClass}>
            {t("fullName")} <span className="text-[#9A7B4F]">*</span>
          </label>
          <input
            id={`fullName-${variant}`}
            type="text"
            autoComplete="name"
            placeholder={isCompact ? "" : t("fullNamePlaceholder")}
            aria-invalid={Boolean(errors.fullName)}
            className={`${inputBaseClass} ${
              errors.fullName ? "border-red-500" : "border-[#D4CDC2]"
            }`}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`email-${variant}`} className={labelClass}>
            {t("email")} <span className="text-[#9A7B4F]">*</span>
          </label>
          <input
            id={`email-${variant}`}
            type="email"
            autoComplete="email"
            placeholder={isCompact ? "" : t("emailPlaceholder")}
            aria-invalid={Boolean(errors.email)}
            className={`${inputBaseClass} ${
              errors.email ? "border-red-500" : "border-[#D4CDC2]"
            }`}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`phone-${variant}`} className={labelClass}>
            {t("phone")} <span className="text-[#9A7B4F]">*</span>
          </label>
          <input
            id={`phone-${variant}`}
            type="tel"
            autoComplete="tel"
            placeholder={isCompact ? "" : t("phonePlaceholder")}
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBaseClass} ${
              errors.phone ? "border-red-500" : "border-[#D4CDC2]"
            }`}
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      {!isCompact && <div className="border-t border-[#EAE5DC]" />}

      {/* Row 2 & 3: Property */}
      <div
        className={
          isCompact
            ? "grid grid-cols-1 gap-3 sm:grid-cols-3"
            : "grid grid-cols-1 gap-5 sm:grid-cols-6"
        }
      >
        {!isCompact && (
          <div className="sm:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A7B4F]">
              {t("propertySection")}
            </p>
          </div>
        )}

        <div className={isCompact ? "" : "sm:col-span-6"}>
          <label htmlFor={`propertyAddress-${variant}`} className={labelClass}>
            {t("propertyAddress")} <span className="text-[#9A7B4F]">*</span>
          </label>
          <input
            id={`propertyAddress-${variant}`}
            type="text"
            autoComplete="street-address"
            placeholder={isCompact ? "" : t("propertyAddressPlaceholder")}
            aria-invalid={Boolean(errors.propertyAddress)}
            className={`${inputBaseClass} ${
              errors.propertyAddress ? "border-red-500" : "border-[#D4CDC2]"
            }`}
            {...register("propertyAddress")}
          />
          {errors.propertyAddress && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.propertyAddress.message}
            </p>
          )}
        </div>

        <div className={isCompact ? "" : "sm:col-span-2"}>
          <label htmlFor={`postalCode-${variant}`} className={labelClass}>
            {t("postalCode")} <span className="text-[#9A7B4F]">*</span>
          </label>
          <input
            id={`postalCode-${variant}`}
            type="text"
            autoComplete="postal-code"
            placeholder={isCompact ? "" : t("postalCodePlaceholder")}
            aria-invalid={Boolean(errors.postalCode)}
            className={`${inputBaseClass} ${
              errors.postalCode ? "border-red-500" : "border-[#D4CDC2]"
            }`}
            {...register("postalCode")}
          />
          {errors.postalCode && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.postalCode.message}
            </p>
          )}
        </div>

        <div className={isCompact ? "" : "sm:col-span-4"}>
          <label htmlFor={`city-${variant}`} className={labelClass}>
            {t("city")} <span className="text-[#9A7B4F]">*</span>
          </label>
          <input
            id={`city-${variant}`}
            type="text"
            autoComplete="address-level2"
            placeholder={isCompact ? "" : t("cityPlaceholder")}
            aria-invalid={Boolean(errors.city)}
            className={`${inputBaseClass} ${
              errors.city ? "border-red-500" : "border-[#D4CDC2]"
            }`}
            {...register("city")}
          />
          {errors.city && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.city.message}
            </p>
          )}
        </div>

        <div className={isCompact ? "" : "sm:col-span-3"}>
          <label htmlFor={`propertyType-${variant}`} className={labelClass}>
            {t("propertyType")} <span className="text-[#9A7B4F]">*</span>
          </label>
          <select
            id={`propertyType-${variant}`}
            defaultValue=""
            aria-invalid={Boolean(errors.propertyType)}
            className={`${inputBaseClass} ${
              errors.propertyType ? "border-red-500" : "border-[#D4CDC2]"
            }`}
            {...register("propertyType")}
          >
            <option value="" disabled>
              {t("propertyTypePlaceholder")}
            </option>
            {PROPERTY_TYPES.map((typeKey) => (
              <option key={typeKey} value={typeKey}>
                {t(`propertyTypes.${typeKey}`)}
              </option>
            ))}
          </select>
          {errors.propertyType && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.propertyType.message}
            </p>
          )}
        </div>

        <div className={isCompact ? "" : "sm:col-span-3"}>
          <label htmlFor={`residentialUnits-${variant}`} className={labelClass}>
            {t("residentialUnits")} <span className="text-[#9A7B4F]">*</span>
          </label>
          <input
            id={`residentialUnits-${variant}`}
            type="number"
            min={1}
            max={10000}
            placeholder={isCompact ? "" : t("residentialUnitsPlaceholder")}
            aria-invalid={Boolean(errors.residentialUnits)}
            className={`${inputBaseClass} ${
              errors.residentialUnits ? "border-red-500" : "border-[#D4CDC2]"
            }`}
            {...register("residentialUnits", { valueAsNumber: true })}
          />
          {errors.residentialUnits && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.residentialUnits.message}
            </p>
          )}
        </div>

        <div className={isCompact ? "" : "sm:col-span-6"}>
          <label htmlFor={`occupancyStatus-${variant}`} className={labelClass}>
            {t("occupancyStatus")} <span className="text-[#9A7B4F]">*</span>
          </label>
          <select
            id={`occupancyStatus-${variant}`}
            defaultValue=""
            aria-invalid={Boolean(errors.occupancyStatus)}
            className={`${inputBaseClass} ${
              errors.occupancyStatus ? "border-red-500" : "border-[#D4CDC2]"
            }`}
            {...register("occupancyStatus")}
          >
            <option value="" disabled>
              {t("occupancyStatusPlaceholder")}
            </option>
            {OCCUPANCY_STATUSES.map((statusKey) => (
              <option key={statusKey} value={statusKey}>
                {t(`occupancyStatuses.${statusKey}`)}
              </option>
            ))}
          </select>
          {errors.occupancyStatus && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.occupancyStatus.message}
            </p>
          )}
        </div>

        <div className={isCompact ? "sm:col-span-3" : "sm:col-span-6"}>
          {!isCompact && (
            <label htmlFor={`message-${variant}`} className={labelClass}>
              {t("message")}
            </label>
          )}
          <textarea
            id={`message-${variant}`}
            rows={isCompact ? 2 : 4}
            placeholder={isCompact ? t("message") : t("messagePlaceholder")}
            aria-label={t("message")}
            className={`${inputBaseClass} border-[#D4CDC2] resize-y`}
            {...register("message")}
          />
        </div>
      </div>

      {/* Consent & Submit */}
      <div
        className={
          isCompact
            ? "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1"
            : "space-y-5"
        }
      >
        <div className="space-y-1.5">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              aria-invalid={Boolean(errors.privacyConsent)}
              className="mt-0.5 h-4 w-4 rounded-[2px] border-[#D4CDC2] text-[#142921] focus:ring-[#142921]"
              {...register("privacyConsent")}
            />
            <span className="text-xs leading-relaxed text-[#525A55]">
              {t("privacyConsent")}{" "}
              <Link
                href="/privacy"
                className="font-medium text-[#142921] underline decoration-[#9A7B4F] underline-offset-4"
              >
                Privacy
              </Link>
            </span>
          </label>
          {errors.privacyConsent && (
            <p className="text-xs text-red-700" role="alert">
              {errors.privacyConsent.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold transition-colors disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer ${
            isCompact
              ? "bg-[#C5A46D] text-[#0E241C] hover:bg-[#D4B47D]"
              : "w-full sm:w-auto bg-[#142921] text-[#F7F5F0] hover:bg-[#1E3B30]"
          }`}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>{t("submitting")}</span>
            </>
          ) : (
            <>
              <span>{t("submit")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
