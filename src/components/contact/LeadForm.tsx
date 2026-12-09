"use client";

import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { getAttribution } from "@/lib/attribution";
import { getRecaptchaToken, preloadRecaptcha } from "@/lib/recaptcha-client";
import {
  leadCompactSchema,
  leadFullSchema,
  leadNewsletterSchema,
  experienceOfInterestOptions,
  SMS_CONSENT_TEXT,
  type LeadCompactInput,
  type LeadFullInput,
  type LeadNewsletterInput,
} from "@/lib/lead";
import {
  leadAnalyticsContext,
  trackLead,
  trackNewsletterSignup,
  type BusinessUnit,
} from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { countries } from "@/data/countries";
import { subdivisionsByCountry } from "@/data/subdivisions";

const EASE = [0.16, 1, 0.3, 1] as const;

type Tone = "light" | "dark";

/**
 * The site-wide lead form, in three variants:
 *  - "compact": name, email, phone — lowest friction, for tight placements.
 *  - "full": the Schedule a Call form (contact details, trip context,
 *    consent) — used in the Schedule a Call modal/page and end-of-page CTAs.
 *  - "newsletter": the "Join the FlyWays Community" pop-up (First/Last/Email).
 *
 * All post to the same /api/lead endpoint, tagged with their variant.
 */
export function LeadForm({
  tone = "light",
  variant = "full",
  dense = false,
  businessUnit,
  experience,
  onSuccess,
}: {
  tone?: Tone;
  variant?: "compact" | "full" | "newsletter";
  /** Tighter spacing/sizing — for the compact/newsletter variants in a modal. */
  dense?: boolean;
  businessUnit?: BusinessUnit;
  experience?: string;
  /** Newsletter variant only: called a few seconds after the success message shows. */
  onSuccess?: () => void;
}) {
  if (variant === "newsletter") {
    return <NewsletterForm tone={tone} dense={dense} onSuccess={onSuccess} />;
  }
  if (variant === "compact") {
    return <CompactForm tone={tone} dense={dense} businessUnit={businessUnit} experience={experience} />;
  }
  return <FullForm tone={tone} businessUnit={businessUnit} experience={experience} />;
}

/** How long the newsletter success message stays up before onSuccess fires. */
const SUCCESS_AUTOCLOSE_MS = 3000;

async function postLead(payload: object) {
  const recaptchaToken = await getRecaptchaToken("lead");
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // Suma el origen de la visita (UTM / gclid / fbclid), si hay uno
    // guardado, y el token de reCAPTCHA.
    body: JSON.stringify({ ...payload, attribution: getAttribution(), recaptchaToken }),
  });
  if (!res.ok) throw new Error("Request failed");
}

function toneClasses(tone: Tone, dense = false) {
  const dark = tone === "dark";
  return {
    dark,
    labelCls: cn(
      "block text-xs font-medium uppercase tracking-[0.15em]",
      dark ? "text-paper/70" : "text-ink/60",
    ),
    inputCls: cn(
      "w-full rounded-lg border bg-transparent text-sm outline-none transition-colors",
      dense ? "mt-1.5 px-3.5 py-2.5" : "mt-2 px-4 py-3",
      dark
        ? "border-paper/25 text-paper placeholder:text-paper/40 focus:border-sky"
        : "border-ink/15 text-ink placeholder:text-ink/35 focus:border-olive",
    ),
    errorCls: dark ? "text-sky" : "text-bark",
    checkboxCls: cn(
      "mt-0.5 h-4 w-4 shrink-0 rounded border",
      dark ? "border-paper/40 accent-sky" : "border-ink/25 accent-olive",
    ),
    checkboxLabelCls: cn("text-sm", dark ? "text-paper/80" : "text-ink/70"),
  };
}

function submitButtonCls(dark: boolean, dense = false) {
  return cn(
    "inline-flex w-full items-center justify-center gap-2 rounded-full text-sm font-medium tracking-wide transition-all duration-150 active:scale-[0.98] disabled:opacity-60 sm:w-auto",
    dense ? "px-6 py-3" : "px-7 py-3.5",
    dark
      ? "bg-sky text-teal hover:bg-paper"
      : "bg-olive text-paper hover:bg-bark hover:-translate-y-0.5",
  );
}

function SuccessState({
  dark,
  dense = false,
  heading = "Thank you — message received.",
  body = "A real person at FlyWays will be in touch shortly. No bots, no queues.",
}: {
  dark: boolean;
  dense?: boolean;
  heading?: string;
  body?: string;
}) {
  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={cn(
        "flex flex-col items-start gap-3 rounded-2xl",
        dense ? "p-6" : "p-8",
        dark ? "bg-paper/[0.06]" : "bg-paper-dim",
      )}
    >
      <motion.span
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
        className={cn(
          "flex items-center justify-center rounded-full bg-olive text-paper",
          dense ? "h-10 w-10 text-xl" : "h-12 w-12 text-2xl",
        )}
      >
        ✓
      </motion.span>
      <h3 className={cn("font-display", dense ? "text-xl" : "text-2xl")}>{heading}</h3>
      <p className={cn("text-sm", dark ? "text-paper/75" : "text-ink/70")}>{body}</p>
    </motion.div>
  );
}

/* ---------------------------------------------------------------- compact */

function CompactForm({
  tone,
  dense = false,
  businessUnit,
  experience,
}: {
  tone: Tone;
  dense?: boolean;
  businessUnit?: BusinessUnit;
  experience?: string;
}) {
  const pathname = usePathname();
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LeadCompactInput>({
    resolver: zodResolver(leadCompactSchema),
    defaultValues: {
      variant: "compact",
      preferPhoneCall: false,
      subscribeNewsletter: true,
      smsConsent: false,
    },
  });

  const { dark, labelCls, inputCls, errorCls, checkboxCls, checkboxLabelCls } = toneClasses(
    tone,
    dense,
  );

  const onSubmit = async (data: LeadCompactInput) => {
    try {
      await postLead({ ...data, source: pathname });
      setSubmitted(true);
      trackLead({
        source: pathname,
        variant: "compact",
        newsletterOptIn: data.subscribeNewsletter,
        businessUnit,
        experience,
      });
      if (data.subscribeNewsletter) {
        trackNewsletterSignup({
          formName: "Main Contact Form",
          signupMethod: "lead_form_checkbox",
          source: pathname,
          businessUnit,
          experience,
        });
      }
    } catch {
      setError("root", {
        message: "Something went wrong. Please email us — we'll get right back to you.",
      });
    }
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {submitted ? (
          <SuccessState dark={dark} dense={dense} />
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit(onSubmit)}
            onFocus={preloadRecaptcha}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className={cn("grid", dense ? "gap-3.5" : "gap-5")}
            noValidate
          >
            <Field label="Name" error={errors.name?.message} labelCls={labelCls} errorCls={errorCls}>
              <input
                type="text"
                autoComplete="name"
                placeholder="Your name"
                className={inputCls}
                {...register("name")}
              />
            </Field>

            <Field label="Email" error={errors.email?.message} labelCls={labelCls} errorCls={errorCls}>
              <input
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
                className={inputCls}
                {...register("email")}
              />
            </Field>

            <Field label="Phone" error={errors.phone?.message} labelCls={labelCls} errorCls={errorCls}>
              <input
                type="tel"
                autoComplete="tel"
                placeholder="Your phone number"
                className={inputCls}
                {...register("phone")}
              />
            </Field>

            <div className="space-y-2.5">
              <label className="flex items-start gap-2.5">
                <input type="checkbox" className={checkboxCls} {...register("preferPhoneCall")} />
                <span className={checkboxLabelCls}>I prefer a phone call</span>
              </label>

              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  className={checkboxCls}
                  {...register("subscribeNewsletter")}
                />
                <span className={checkboxLabelCls}>
                  Keep me posted with FlyWays trips and openings (newsletter)
                </span>
              </label>

              <SmsConsentCheckbox
                checkboxCls={checkboxCls}
                checkboxLabelCls={checkboxLabelCls}
                {...register("smsConsent")}
              />
            </div>

            {/* Honeypot — visually hidden, not for humans */}
            <div aria-hidden className="hidden">
              <label>
                Company
                <input tabIndex={-1} autoComplete="off" {...register("company")} />
              </label>
            </div>

            <div>
              {errors.root && (
                <p className={cn("mb-3 text-sm", errorCls)}>{errors.root.message}</p>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className={submitButtonCls(dark, dense)}
              >
                {isSubmitting ? "Sending…" : "Send & get a reply →"}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/* --------------------------------------------------------------- newsletter */

/** "Join the FlyWays Community" — First/Last/Email, SUBSCRIBE. Top-of-funnel. */
function NewsletterForm({
  tone,
  dense = false,
  onSuccess,
}: {
  tone: Tone;
  dense?: boolean;
  onSuccess?: () => void;
}) {
  const pathname = usePathname();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!submitted || !onSuccess) return;
    const timer = setTimeout(onSuccess, SUCCESS_AUTOCLOSE_MS);
    return () => clearTimeout(timer);
  }, [submitted, onSuccess]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LeadNewsletterInput>({
    resolver: zodResolver(leadNewsletterSchema),
    defaultValues: { variant: "newsletter" },
  });

  const { dark, labelCls, inputCls, errorCls } = toneClasses(tone, dense);

  const onSubmit = async (data: LeadNewsletterInput) => {
    try {
      await postLead({ ...data, source: pathname });
      setSubmitted(true);
      trackNewsletterSignup({
        formName: "Join the FlyWays Community",
        signupMethod: "popup",
        source: pathname,
      });
    } catch {
      setError("root", {
        message: "Something went wrong. Please try again in a moment.",
      });
    }
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {submitted ? (
          <SuccessState
            dark={dark}
            dense={dense}
            heading="You're in."
            body="Watch your inbox for FlyWays deals, seasonal promotions and trip availability."
          />
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit(onSubmit)}
            onFocus={preloadRecaptcha}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className={cn("grid", dense ? "gap-3.5" : "gap-5")}
            noValidate
          >
            <p className={cn("text-sm", dark ? "text-paper/75" : "text-ink/70")}>
              Enter your email to stay in the loop.
            </p>

            <Field label="First Name" error={errors.firstName?.message} labelCls={labelCls} errorCls={errorCls}>
              <input
                type="text"
                autoComplete="given-name"
                className={inputCls}
                {...register("firstName")}
              />
            </Field>

            <Field label="Last Name" error={errors.lastName?.message} labelCls={labelCls} errorCls={errorCls}>
              <input
                type="text"
                autoComplete="family-name"
                className={inputCls}
                {...register("lastName")}
              />
            </Field>

            <Field label="Email" error={errors.email?.message} labelCls={labelCls} errorCls={errorCls}>
              <input
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
                className={inputCls}
                {...register("email")}
              />
            </Field>

            <div aria-hidden className="hidden">
              <label>
                Company
                <input tabIndex={-1} autoComplete="off" {...register("company")} />
              </label>
            </div>

            <div>
              {errors.root && (
                <p className={cn("mb-3 text-sm", errorCls)}>{errors.root.message}</p>
              )}
              <button type="submit" disabled={isSubmitting} className={submitButtonCls(dark, dense)}>
                {isSubmitting ? "Sending…" : "SUBSCRIBE"}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------- full */

function FullForm({
  tone,
  businessUnit,
  experience,
}: {
  tone: Tone;
  businessUnit?: BusinessUnit;
  experience?: string;
}) {
  const pathname = usePathname();
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    resetField,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LeadFullInput>({
    resolver: zodResolver(leadFullSchema),
    defaultValues: {
      variant: "full",
      preferPhoneCall: false,
      subscribeNewsletter: true,
      agreeContact: false,
      smsConsent: false,
      ...(experience &&
      (experienceOfInterestOptions as readonly string[]).includes(experience)
        ? { experienceOfInterest: experience as LeadFullInput["experienceOfInterest"] }
        : {}),
    },
  });

  const { dark, labelCls, inputCls, errorCls, checkboxCls, checkboxLabelCls } = toneClasses(tone);
  const selectedCountry = useWatch({ control, name: "country" });
  const states = selectedCountry ? subdivisionsByCountry[selectedCountry] : undefined;

  const onSubmit = async (data: LeadFullInput) => {
    try {
      await postLead({ ...data, source: pathname });
      setSubmitted(true);
      const leadContext = leadAnalyticsContext(data.experienceOfInterest, { businessUnit, experience });
      trackLead({
        source: pathname,
        variant: "full",
        newsletterOptIn: data.subscribeNewsletter,
        ...leadContext,
      });
      if (data.subscribeNewsletter) {
        trackNewsletterSignup({
          formName: "Main Contact Form",
          signupMethod: "lead_form_checkbox",
          source: pathname,
          ...leadContext,
        });
      }
    } catch {
      setError("root", {
        message: "Something went wrong. Please email us — we'll get right back to you.",
      });
    }
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {submitted ? (
          <SuccessState dark={dark} />
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit(onSubmit)}
            onFocus={preloadRecaptcha}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid gap-5 sm:grid-cols-2"
            noValidate
          >
            <Field label="First name" error={errors.firstName?.message} labelCls={labelCls} errorCls={errorCls}>
              <input
                type="text"
                autoComplete="given-name"
                placeholder="First name"
                className={inputCls}
                {...register("firstName")}
              />
            </Field>

            <Field label="Last name" error={errors.lastName?.message} labelCls={labelCls} errorCls={errorCls}>
              <input
                type="text"
                autoComplete="family-name"
                placeholder="Last name"
                className={inputCls}
                {...register("lastName")}
              />
            </Field>

            <Field label="Email" error={errors.email?.message} labelCls={labelCls} errorCls={errorCls}>
              <input
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
                className={inputCls}
                {...register("email")}
              />
            </Field>

            <Field label="Phone number" error={errors.phone?.message} labelCls={labelCls} errorCls={errorCls}>
              <input
                type="tel"
                autoComplete="tel"
                placeholder="Your phone number"
                className={inputCls}
                {...register("phone")}
              />
            </Field>

            <Field label="Country" error={errors.country?.message} labelCls={labelCls} errorCls={errorCls}>
              <select
                autoComplete="country"
                defaultValue=""
                className={cn(inputCls, "appearance-none")}
                {...register("country", { onChange: () => resetField("state", { defaultValue: "" }) })}
              >
                <option value="" disabled className="bg-paper text-ink">
                  Select a country
                </option>
                {countries.map((c) => (
                  <option key={c.code} value={c.code} className="bg-paper text-ink">
                    {c.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="State / Province" error={errors.state?.message} labelCls={labelCls} errorCls={errorCls}>
              {states ? (
                <select
                  autoComplete="address-level1"
                  defaultValue=""
                  className={cn(inputCls, "appearance-none")}
                  {...register("state")}
                >
                  <option value="" disabled className="bg-paper text-ink">
                    Select a State/Province
                  </option>
                  {states.map((s) => (
                    <option key={s.code} value={s.code} className="bg-paper text-ink">
                      {s.name}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  autoComplete="address-level1"
                  placeholder="State/Province"
                  className={inputCls}
                  {...register("state")}
                />
              )}
            </Field>

            <div className="sm:col-span-2">
              <Field
                label="Experience of Interest"
                error={errors.experienceOfInterest?.message}
                labelCls={labelCls}
                errorCls={errorCls}
              >
                <select
                  defaultValue=""
                  className={cn(inputCls, "appearance-none")}
                  {...register("experienceOfInterest")}
                >
                  <option value="" disabled className="bg-paper text-ink">
                    Select an experience
                  </option>
                  {experienceOfInterestOptions.map((o) => (
                    <option key={o} value={o} className="bg-paper text-ink">
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field
                label="Message / Tell us more"
                required={false}
                error={errors.message?.message}
                labelCls={labelCls}
                errorCls={errorCls}
              >
                <textarea
                  rows={3}
                  placeholder="Group size, approximate dates, hunters vs. non-hunters, kids, experience you're interested in, etc."
                  className={cn(inputCls, "resize-none")}
                  {...register("message")}
                />
              </Field>
            </div>

            <div className="sm:col-span-2 space-y-3">
              <label className="flex items-start gap-2.5">
                <input type="checkbox" className={checkboxCls} {...register("preferPhoneCall")} />
                <span className={checkboxLabelCls}>I prefer a phone call</span>
              </label>

              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  className={checkboxCls}
                  {...register("subscribeNewsletter")}
                />
                <span className={checkboxLabelCls}>
                  Keep me posted with FlyWays trips and openings (newsletter)
                </span>
              </label>

              <label className="flex items-start gap-2.5">
                <input type="checkbox" className={checkboxCls} {...register("agreeContact")} />
                <span className={checkboxLabelCls}>
                  I agree to be contacted by FlyWays via Email. To opt out, you can click the
                  unsubscribe link in the emails.
                </span>
              </label>

              <SmsConsentCheckbox
                checkboxCls={checkboxCls}
                checkboxLabelCls={checkboxLabelCls}
                {...register("smsConsent")}
              />
            </div>

            {/* Honeypot — visually hidden, not for humans */}
            <div aria-hidden className="hidden">
              <label>
                Company
                <input tabIndex={-1} autoComplete="off" {...register("company")} />
              </label>
            </div>

            <div className="sm:col-span-2">
              {errors.root && (
                <p className={cn("mb-3 text-sm", errorCls)}>{errors.root.message}</p>
              )}
              <button type="submit" disabled={isSubmitting} className={submitButtonCls(dark)}>
                {isSubmitting ? "Sending…" : "SUBMIT"}
              </button>
              <p className={cn("mt-3 text-xs", dark ? "text-paper/45" : "text-ink/40")}>
                <a href="/privacy" className="underline hover:no-underline">
                  Privacy
                </a>
                {" · "}
                <a href="/terms" className="underline hover:no-underline">
                  Terms
                </a>
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ shared */

/**
 * SMS opt-in, separate from submitting: unchecked by default and never
 * required. The label is SMS_CONSENT_TEXT, the same text the CRM lead
 * records when it's checked. Takes react-hook-form's register() props
 * (React 19 passes `ref` through as a regular prop).
 */
function SmsConsentCheckbox({
  checkboxCls,
  checkboxLabelCls,
  ...inputProps
}: React.ComponentProps<"input"> & { checkboxCls: string; checkboxLabelCls: string }) {
  return (
    <label className="flex items-start gap-2.5">
      <input type="checkbox" className={checkboxCls} {...inputProps} />
      <span className={checkboxLabelCls}>
        {SMS_CONSENT_TEXT}{" "}
        <a href="/privacy" className="underline hover:no-underline">
          Privacy Policy
        </a>
        .
      </span>
    </label>
  );
}

/**
 * Labeled form field. Fields are required by default (they mirror the zod
 * schemas in src/lib/lead.ts) and show an asterisk; pass `required={false}`
 * for the optional ones (e.g. Message).
 */
function Field({
  label,
  error,
  labelCls,
  errorCls,
  required = true,
  children,
}: {
  label: string;
  error?: string;
  labelCls: string;
  errorCls: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className={labelCls}>
        {label}
        {required && (
          <>
            <span aria-hidden className="ml-0.5">
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        )}
      </span>
      {children}
      {error && <span className={cn("mt-1.5 block text-xs", errorCls)}>{error}</span>}
    </label>
  );
}
