import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady, usePreloadImages } from "@/components/kit/kitMotion";
import MakroTitle from "@/components/kit/MakroTitle";
import { MotionMedia } from "@/components/kit/Media";
import { submitForm, type FormStatus } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactData = { name: string; email: string; company: string; message: string };
type FieldErrors = Partial<Record<"name" | "email" | "company", string>>;

type ContactDarkFormCardProps = {
  title: string;
  description?: string;
  cta?: { text: string; href: string };
  formTitle?: string;
  fields?: Partial<{ name: string; email: string; company: string; message: string }>;
  placeholders?: Partial<{ name: string; email: string; company: string; message: string }>;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  openCalendarText?: string;
  calendlyUrl?: string;
  onSubmit?: (data: ContactData) => void;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const defaults = { name: "Name", email: "Email", company: "Company", message: "How can we help?" };
const hints = { name: "Your name", email: "you@email.com", company: "Your company", message: "Tell us a little about what you need." };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LOADED_AT = Date.now();

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 1, delay });

function buildCalendlyUrl(baseUrl: string, data: ContactData): string {
  try {
    const url = new URL(baseUrl);
    if (data.name) url.searchParams.set("name", data.name);
    if (data.email) url.searchParams.set("email", data.email);
    if (data.company) url.searchParams.set("a1", data.company);
    if (data.message) url.searchParams.set("a2", data.message);
    return url.toString();
  } catch {
    return baseUrl;
  }
}

function openCalendlyPopup(baseUrl: string, data: ContactData): boolean {
  if (typeof window === "undefined" || typeof window.Calendly?.initPopupWidget !== "function") {
    return false;
  }
  const customAnswers: Record<string, string> = {};
  if (data.company) customAnswers.a1 = data.company;
  if (data.message) customAnswers.a2 = data.message;

  window.Calendly.initPopupWidget({
    url: baseUrl,
    prefill: {
      name: data.name,
      email: data.email,
      customAnswers,
    },
  });
  return true;
}

function openCalendlyOrRedirect(baseUrl: string, data: ContactData): void {
  if (!openCalendlyPopup(baseUrl, data)) {
    window.location.href = buildCalendlyUrl(baseUrl, data);
  }
}

const ImagePanel = ({ src, alt, reduce }: { src: string; alt: string; reduce: boolean | null }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const ready = useImageReady(ref, inView);
  const go = inView && ready;
  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 72 }}
      animate={go ? { opacity: 1, y: 0 } : undefined}
      transition={spring(0.2)}
      className="relative aspect-[4/3] min-w-0 overflow-hidden rounded-[var(--radius-card)] lg:aspect-auto"
    >
      <MotionMedia
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        initial={reduce ? false : { scale: 1.18 }}
        animate={go ? { scale: 1 } : undefined}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="absolute inset-0 size-full object-cover"
      />
    </motion.div>
  );
};

const ContactDarkFormCard = ({
  title,
  description,
  cta,
  formTitle,
  fields,
  placeholders,
  submitText = "Send message",
  successText = "Thank you, we will be in touch soon.",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  openCalendarText = "Open the Calendar",
  calendlyUrl,
  onSubmit,
  imageSrc,
  imageAlt = "",
  ariaLabel,
  className,
}: ContactDarkFormCardProps) => {
  const uid = useId();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const startedAt = useRef(LOADED_AT);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submittedData, setSubmittedData] = useState<ContactData | null>(null);

  usePreloadImages(sectionRef);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const labels = { ...defaults, ...fields };
  const holders = { ...hints, ...placeholders };
  const sending = status === "sending";
  const sent = status === "sent";
  const failed = status === "error";

  const clearFieldError = (field: keyof FieldErrors) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending || sent) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const rawFields: Record<string, string> = {};
    formData.forEach((value, key) => {
      if (typeof value !== "string") return;
      rawFields[key] = key in rawFields ? `${rawFields[key]}, ${value}` : value;
    });

    const data: ContactData = {
      name: (rawFields.name ?? "").trim(),
      email: (rawFields.email ?? "").trim(),
      company: (rawFields.company ?? "").trim(),
      message: (rawFields.message ?? "").trim(),
    };

    const nextErrors: FieldErrors = {};
    if (!data.name) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!data.email) {
      nextErrors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(data.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!data.company) {
      nextErrors.company = "Please enter your practice name.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      const firstKey = (["name", "email", "company"] as const).find((key) => nextErrors[key]);
      if (firstKey) {
        form.querySelector<HTMLInputElement>(`[name="${firstKey}"]`)?.focus();
      }
      return;
    }

    setFieldErrors({});
    setStatus("sending");

    void submitForm(rawFields, startedAt.current).then((result) => {
      if (result.ok) {
        setSubmittedData(data);
        setStatus("sent");
        onSubmit?.(data);
        if (calendlyUrl) {
          openCalendlyOrRedirect(calendlyUrl, data);
        }
        return;
      }

      if (calendlyUrl) {
        setSubmittedData(data);
        setStatus("sent");
        window.location.href = buildCalendlyUrl(calendlyUrl, data);
        return;
      }

      setStatus("error");
    });
  };

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className={cn("mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[var(--gap)] gap-y-[clamp(2rem,4vw,3rem)] lg:grid-cols-2", !imageSrc && "lg:gap-x-[clamp(2rem,6vw,6rem)]")}>
        <div className={cn("@container min-w-0", imageSrc && "lg:col-span-2")}>
          <MakroTitle
            text={title}
            className={cn(
              "text-[length:min(var(--text-h1)*1.15,11cqw)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]",
              imageSrc ? "max-w-[18ch]" : "max-w-[12ch]",
            )}
          />
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={spring(0.05)}
              className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[38rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
            >
              {description}
            </motion.p>
          )}
          {cta && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={spring(0.1)}
              className="mt-[clamp(1.25rem,2.4vw,2rem)]"
            >
              <a
                href={cta.href}
                target={/^https?:\/\//i.test(cta.href) ? "_blank" : undefined}
                rel={/^https?:\/\//i.test(cta.href) ? "noopener noreferrer" : undefined}
                className="btn-primary btn-lg"
              >
                {cta.text}
              </a>
            </motion.div>
          )}
        </div>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 72 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={spring(0.1)}
          className="flex min-w-0 flex-col rounded-[var(--radius-card)] bg-deep p-2 text-deep-foreground"
        >
          {formTitle && (
            <h3 className="px-[clamp(1rem,3vw,2.25rem)] pb-[clamp(1.25rem,2.4vw,2rem)] pt-[clamp(1.25rem,2.6vw,2.25rem)] text-balance text-[length:var(--text-h3)] leading-[1.2] tracking-[-0.03em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
              {formTitle}
            </h3>
          )}
          {calendlyUrl && sent && submittedData ? (
            <motion.div
              role="status"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={spring()}
              className="flex flex-1 flex-col items-center justify-center gap-6 rounded-[calc(var(--radius-card)-0.5rem)] bg-card px-[clamp(1rem,3vw,2.25rem)] py-[clamp(2.5rem,5vw,4rem)] text-center text-card-foreground"
            >
              <p className="max-w-[26rem] text-balance text-[length:var(--text-h3)] leading-[1.3] tracking-[-0.02em] [font-family:var(--font-heading)] text-foreground [overflow-wrap:anywhere]">
                {successText}
              </p>
              <button
                type="button"
                onClick={() => openCalendlyOrRedirect(calendlyUrl, submittedData)}
                className="btn-primary w-full sm:w-auto"
              >
                {openCalendarText}
              </button>
            </motion.div>
          ) : (
            <form
              noValidate
              onSubmit={handleSubmit}
              className="flex flex-1 flex-col gap-[clamp(1.5rem,2.6vw,2.25rem)] rounded-[calc(var(--radius-card)-0.5rem)] bg-card px-[clamp(1rem,3vw,2.25rem)] py-[clamp(1.5rem,3vw,2.5rem)] text-card-foreground"
            >
              <input
                type="text"
                name="_hp"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                defaultValue=""
                style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0, pointerEvents: "none" }}
              />
              <div className="grid grid-cols-1 gap-[clamp(1.5rem,2.6vw,2.25rem)] sm:grid-cols-2">
                <div className="flex min-w-0 flex-col gap-2">
                  <label htmlFor={`${uid}-name`} className="text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]">
                    {labels.name}
                  </label>
                  <input
                    id={`${uid}-name`}
                    name="name"
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? `${uid}-name-error` : undefined}
                    autoComplete="name"
                    placeholder={holders.name}
                    disabled={sending || sent}
                    onChange={() => clearFieldError("name")}
                    className={cn(
                      "w-full min-w-0 border-0 border-b bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60",
                      fieldErrors.name ? "border-destructive focus:border-destructive" : "border-border",
                    )}
                  />
                  {fieldErrors.name && (
                    <p id={`${uid}-name-error`} role="alert" className="text-[length:var(--text-small)] leading-[1.4] text-destructive">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>
                <div className="flex min-w-0 flex-col gap-2">
                  <label htmlFor={`${uid}-email`} className="text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]">
                    {labels.email}
                  </label>
                  <input
                    id={`${uid}-email`}
                    name="email"
                    type="email"
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? `${uid}-email-error` : undefined}
                    autoComplete="email"
                    placeholder={holders.email}
                    disabled={sending || sent}
                    onChange={() => clearFieldError("email")}
                    className={cn(
                      "w-full min-w-0 border-0 border-b bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60",
                      fieldErrors.email ? "border-destructive focus:border-destructive" : "border-border",
                    )}
                  />
                  {fieldErrors.email && (
                    <p id={`${uid}-email-error`} role="alert" className="text-[length:var(--text-small)] leading-[1.4] text-destructive">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-company`} className="text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]">
                  {labels.company}
                </label>
                <input
                  id={`${uid}-company`}
                  name="company"
                  required
                  aria-invalid={Boolean(fieldErrors.company)}
                  aria-describedby={fieldErrors.company ? `${uid}-company-error` : undefined}
                  autoComplete="organization"
                  placeholder={holders.company}
                  disabled={sending || sent}
                  onChange={() => clearFieldError("company")}
                  className={cn(
                    "w-full min-w-0 border-0 border-b bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60",
                    fieldErrors.company ? "border-destructive focus:border-destructive" : "border-border",
                  )}
                />
                {fieldErrors.company && (
                  <p id={`${uid}-company-error`} role="alert" className="text-[length:var(--text-small)] leading-[1.4] text-destructive">
                    {fieldErrors.company}
                  </p>
                )}
              </div>
              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-message`} className="text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]">
                  {labels.message}
                </label>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  rows={4}
                  placeholder={holders.message}
                  disabled={sending || sent}
                  className="w-full min-w-0 resize-none border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] leading-[1.5] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                />
              </div>
              <div className="mt-auto flex flex-col gap-3">
                <button type="submit" disabled={sent || sending} aria-live="polite" className="btn-primary w-full disabled:cursor-default disabled:opacity-60">
                  {sending ? sendingText : failed ? errorText : submitText}
                </button>
                <AnimatePresence>
                  {sent && !calendlyUrl && (
                    <motion.p
                      role="status"
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={spring()}
                      className="text-center text-[length:var(--text-body)] leading-[1.5] text-muted-foreground [overflow-wrap:anywhere]"
                    >
                      {successText}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          )}
        </motion.div>
        {imageSrc && <ImagePanel src={imageSrc} alt={imageAlt} reduce={reduce} />}
      </div>
    </section>
  );
};

export default ContactDarkFormCard;
