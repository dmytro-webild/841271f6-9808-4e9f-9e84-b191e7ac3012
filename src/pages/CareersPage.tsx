import { useEffect, useId, useRef, useState, type ChangeEvent } from "react";
import { useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Briefcase, CheckCircle2, FileText, Send, Sparkles, Upload, Users, X } from "lucide-react";
import MakroTitle from "@/components/kit/MakroTitle";
import Reveal from "@/components/kit/Reveal";
import { useSiteForm } from "@/components/kit/submitForm";

const CAREERS_TITLE = "Careers | Healthcare Business Ops";
const CAREERS_DESCRIPTION =
  "Remote front desk, intake and billing support roles supporting behavioral health practices.";

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

function updateMetaTag(selector: string, content: string): () => void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) return () => {};
  const previous = el.getAttribute("content") ?? "";
  el.setAttribute("content", content);
  return () => {
    el.setAttribute("content", previous);
  };
}

export default function CareersPage() {
  const reduce = useReducedMotion();
  const { hash } = useLocation();
  const uid = useId();
  const form = useSiteForm();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [resumeFileName, setResumeFileName] = useState("");

  useEffect(() => {
    const previousTitle = document.title;
    document.title = CAREERS_TITLE;

    const cleanups = [
      updateMetaTag('meta[property="og:title"]', CAREERS_TITLE),
      updateMetaTag('meta[name="twitter:title"]', CAREERS_TITLE),
      updateMetaTag('meta[name="description"]', CAREERS_DESCRIPTION),
      updateMetaTag('meta[property="og:description"]', CAREERS_DESCRIPTION),
      updateMetaTag('meta[name="twitter:description"]', CAREERS_DESCRIPTION),
    ];

    return () => {
      document.title = previousTitle;
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace(/^#/, "");
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  const handleResumeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setResumeFileName(file ? file.name : "");
  };

  const handleClearResume = () => {
    setResumeFileName("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="relative isolate min-h-svh bg-background text-foreground pb-[var(--section-space)] pt-[clamp(6.5rem,9vw,8.5rem)]">
      {/* Top / Hero Section */}
      <section
        aria-label="Careers"
        className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center"
      >
        <Reveal variant="up" delay={0.1}>
          <div className="flex max-w-full items-center gap-2 rounded-full bg-card px-[0.875rem] py-[0.375rem] text-card-foreground shadow-xs ring-1 ring-border">
            <Sparkles aria-hidden="true" className="size-4 shrink-0 text-foreground opacity-75" strokeWidth={1.5} />
            <p className="truncate text-[length:var(--text-label)] leading-[1.5]">Careers</p>
          </div>
        </Reveal>

        <MakroTitle
          tag="h1"
          text="Join a team that supports behavioral health practices"
          immediate
          byLine
          delay={0.2}
          className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[14em] text-[length:var(--text-display)] leading-[1.2] tracking-[var(--heading-tracking)]"
        />

        <Reveal
          variant="up"
          delay={0.35}
          className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[36rem] text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground"
        >
          <p>
            We are looking for experienced administrative professionals who understand the nuances of therapy and psychiatry practices.
          </p>
        </Reveal>

        <Reveal
          variant="up"
          delay={0.45}
          className="mt-[clamp(1.75rem,3.4vw,3rem)] flex flex-wrap items-center justify-center gap-x-4 gap-y-5"
        >
          <a href="#open-positions" className="btn-primary btn-lg">
            Open Positions
          </a>
          <a href="#why-join" className="btn-secondary btn-lg bg-card">
            Why Join Us
          </a>
        </Reveal>
      </section>

      {/* Why Join Us Section */}
      <section
        id="why-join"
        aria-label="Why Join Us"
        className="mx-auto mt-[var(--section-space)] w-[var(--container)] scroll-mt-24"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={spring}
          className="flex min-w-0 flex-col rounded-[var(--radius-card)] bg-deep p-2 text-deep-foreground"
        >
          <div className="grid grid-cols-1 items-center gap-[clamp(1.5rem,4vw,4rem)] rounded-[calc(var(--radius-card)-0.5rem)] bg-deep p-[clamp(1.75rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div className="flex flex-col items-start">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-deep-foreground/10 px-3.5 py-1 text-[length:var(--text-label)] font-medium text-accent">
                <Users aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={1.75} />
                <span>Why Join Us</span>
              </div>
              <MakroTitle
                text="Help practices focus on their clients"
                className="max-w-[16ch] text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-deep-foreground"
              />
            </div>

            <p className="max-w-[38rem] text-[length:var(--text-body-lg)] leading-[1.65] text-deep-foreground/85">
              Our coordinators are the first point of contact for people seeking care. We prioritize calm, professional communication and high-quality administrative support so that practitioners can focus on therapy rather than paperwork.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Open Positions Section */}
      <section
        id="open-positions"
        aria-label="Open Positions"
        className="mx-auto mt-[var(--section-space)] w-[var(--container)] scroll-mt-24"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={spring}
          className="flex flex-col items-center rounded-[var(--radius-card)] border border-border bg-card p-[clamp(2rem,4.5vw,4rem)] text-center text-card-foreground shadow-xs"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-background px-[0.875rem] py-[0.375rem] text-foreground ring-1 ring-border">
            <Briefcase aria-hidden="true" className="size-4 shrink-0 text-foreground opacity-75" strokeWidth={1.5} />
            <span className="text-[length:var(--text-label)] leading-[1.5]">Open Positions</span>
          </div>

          <MakroTitle
            text="Current opportunities"
            className="max-w-[16em] text-[length:var(--text-h1)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground"
          />

          <p className="mt-4 max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
            We are looking for people who have experience in behavioral health front desk, intake coordination, or billing.
          </p>

          <a href="#apply" className="btn-primary btn-lg mt-8">
            View Open Roles
          </a>
        </motion.div>
      </section>

      {/* Application Form Section */}
      <section
        id="apply"
        aria-label="Apply for a position"
        className="mx-auto mt-[var(--section-space)] w-[var(--container)] max-w-[48rem] scroll-mt-24"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={spring}
          className="flex min-w-0 flex-col rounded-[var(--radius-card)] bg-deep p-2 text-deep-foreground"
        >
          <div className="flex min-w-0 flex-col rounded-[calc(var(--radius-card)-0.5rem)] bg-card px-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(1.5rem,3.5vw,3rem)] text-card-foreground">
            <div className="mb-8 text-center">
              <MakroTitle
                text="Apply for a position"
                className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground"
              />
            </div>

            {form.sent ? (
              <motion.div
                role="status"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={spring}
                className="flex flex-col items-center rounded-[var(--radius-image)] border border-accent/40 bg-accent/20 p-8 text-center text-foreground"
              >
                <CheckCircle2 aria-hidden="true" className="mb-4 size-12 text-foreground" strokeWidth={1.5} />
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.25]">
                  Application submitted
                </h3>
                <p className="mt-2 max-w-[28rem] text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
                  Thank you for applying to Healthcare Business Ops. Our team will review your application and be in touch if your background is a match.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={form.onSubmit} className="flex flex-col gap-[clamp(1.5rem,2.6vw,2rem)]">
                {form.honeypot}
                <input type="hidden" name="resume" value={resumeFileName} />

                <div className="grid grid-cols-1 gap-[clamp(1.5rem,2.6vw,2rem)] sm:grid-cols-2">
                  <div className="flex min-w-0 flex-col gap-2">
                    <label htmlFor={`${uid}-name`} className="text-[length:var(--text-body)] leading-[1.5] text-foreground">
                      Full Name
                    </label>
                    <input
                      id={`${uid}-name`}
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      disabled={form.sending}
                      className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col gap-2">
                    <label htmlFor={`${uid}-email`} className="text-[length:var(--text-body)] leading-[1.5] text-foreground">
                      Email Address
                    </label>
                    <input
                      id={`${uid}-email`}
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      placeholder="your email"
                      disabled={form.sending}
                      className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                  <label htmlFor={`${uid}-experience`} className="text-[length:var(--text-body)] leading-[1.5] text-foreground">
                    Experience
                  </label>
                  <textarea
                    id={`${uid}-experience`}
                    name="experience"
                    required
                    rows={4}
                    placeholder="Tell us about your experience in behavioral health administration"
                    disabled={form.sending}
                    className="w-full min-w-0 resize-none border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] leading-[1.5] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                  />
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                  <label htmlFor={`${uid}-resume`} className="text-[length:var(--text-body)] leading-[1.5] text-foreground">
                    Resume
                  </label>
                  <div className="flex min-w-0 items-center justify-between gap-3 border-b border-border pb-3 pt-1 transition-colors duration-300 focus-within:border-foreground">
                    <label
                      htmlFor={`${uid}-resume`}
                      className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-[length:var(--text-body)]"
                    >
                      {resumeFileName ? (
                        <>
                          <FileText aria-hidden="true" className="size-4 shrink-0 text-foreground" strokeWidth={1.75} />
                          <span className="truncate text-foreground">{resumeFileName}</span>
                        </>
                      ) : (
                        <>
                          <Upload aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                          <span className="text-muted-foreground">Upload your resume</span>
                        </>
                      )}
                    </label>
                    <input
                      ref={fileInputRef}
                      id={`${uid}-resume`}
                      type="file"
                      name="resume_file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeChange}
                      disabled={form.sending}
                      className="sr-only"
                    />
                    {resumeFileName && (
                      <button
                        type="button"
                        onClick={handleClearResume}
                        disabled={form.sending}
                        aria-label="Remove selected resume"
                        className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-60"
                      >
                        <X aria-hidden="true" className="size-4" strokeWidth={1.75} />
                      </button>
                    )}
                  </div>
                </div>

                {form.failed && (
                  <p role="alert" className="text-[length:var(--text-small)] text-destructive">
                    Submission failed. Please check your information and try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={form.sending}
                  aria-live="polite"
                  className="btn-primary mt-2 flex w-full cursor-pointer items-center justify-center gap-2 disabled:cursor-default disabled:opacity-60"
                >
                  {form.sending ? (
                    "Submitting Application..."
                  ) : (
                    <>
                      <Send aria-hidden="true" className="size-4" strokeWidth={1.75} />
                      <span>Submit Application</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
