import { useEffect, useId, useState, type KeyboardEvent } from "react";
import { useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Briefcase, Check, CheckCircle2, Circle, Send, Sparkles, Users } from "lucide-react";
import MakroTitle from "@/components/kit/MakroTitle";
import Reveal from "@/components/kit/Reveal";
import { useSiteForm } from "@/components/kit/submitForm";

const CAREERS_TITLE = "Careers | Healthcare Business Ops";
const CAREERS_DESCRIPTION =
  "Remote front desk, intake and billing support roles supporting behavioral health practices.";

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;

type WhyJoinItem = {
  number: string;
  title: string;
  description: string;
};

const WHY_JOIN_ITEMS: WhyJoinItem[] = [
  {
    number: "1",
    title: "Fully remote",
    description: "Work from home during US Eastern or Central office hours.",
  },
  {
    number: "2",
    title: "Behavioral health training",
    description:
      "Learn intake, scheduling, insurance verification and the EHRs therapy practices use.",
  },
  {
    number: "3",
    title: "Clear contractor terms",
    description: "Your hours, pay and duties are agreed in writing before you start.",
  },
  {
    number: "4",
    title: "A team that backs you up",
    description:
      "You're trained on each account, and a team lead is there when a call or a case gets difficult.",
  },
];

type RoleItem = {
  id: string;
  title: string;
  overview: string;
  responsibilities: string[];
};

const ROLE_TAG = "Part-time · Contractor · Remote";

const ROLE_REQUIREMENTS: string[] = [
  "Clear spoken and written English.",
  "A calm phone manner.",
  "Experience in healthcare administration.",
  "A quiet workspace and reliable internet.",
  "HIPAA training before your first day on an account.",
];

const ROLES: RoleItem[] = [
  {
    id: "intake-and-front-desk-coordinator",
    title: "Intake and Front Desk Coordinator",
    overview:
      "Answer calls and new client inquiries for therapy, psychiatry, ABA and speech therapy practices, book intakes and keep the EHR current.",
    responsibilities: [
      "Answer inbound calls, voicemail and email.",
      "Follow up with new inquiries and book intakes.",
      "Send intake paperwork and confirm sessions.",
      "Send a daily report.",
    ],
  },
  {
    id: "client-care-coordinator",
    title: "Client Care Coordinator",
    overview:
      "Keep each practice's schedule running, from recurring sessions to follow-up with clients who cancel.",
    responsibilities: [
      "Schedule and reschedule sessions.",
      "Manage waitlists and reminders.",
      "Follow up with clients who cancel or go quiet.",
      "Keep the EHR current.",
    ],
  },
  {
    id: "insurance-verification-and-billing-support-specialist",
    title: "Insurance Verification and Billing Support Specialist",
    overview:
      "Check benefits before sessions and follow up on prior authorizations and claims.",
    responsibilities: [
      "Verify eligibility and benefits.",
      "Enter copays and balances.",
      "Follow up on prior authorizations and claims.",
      "Send a daily report.",
    ],
  },
];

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
  const [selectedRoleId, setSelectedRoleId] = useState<string>(ROLES[0].id);

  const selectedRole = ROLES.find((role) => role.id === selectedRoleId) ?? ROLES[0];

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

  const handleRoleKeyDown = (event: KeyboardEvent<HTMLDivElement>, roleId: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelectedRoleId(roleId);
      return;
    }
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const idx = ROLES.findIndex((role) => role.id === roleId);
      setSelectedRoleId(ROLES[(idx + 1) % ROLES.length].id);
      return;
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const idx = ROLES.findIndex((role) => role.id === roleId);
      setSelectedRoleId(ROLES[(idx - 1 + ROLES.length) % ROLES.length].id);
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
          text="Support behavioral health practices from home"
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
            We&apos;re a remote team of front desk, intake and billing support specialists. We add people as new practices join us.
          </p>
        </Reveal>

        <Reveal
          variant="up"
          delay={0.45}
          className="mt-[clamp(1.75rem,3.4vw,3rem)] flex flex-wrap items-center justify-center gap-x-4 gap-y-5"
        >
          <a href="#open-positions" className="btn-primary btn-lg">
            View Roles
          </a>
        </Reveal>
      </section>

      {/* Why Join Us Section */}
      <section
        id="why-join"
        aria-label="Why join us"
        className="mx-auto mt-[var(--section-space)] w-[var(--container)] scroll-mt-24"
      >
        <div className="flex flex-col gap-[clamp(2rem,3.5vw,3rem)]">
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={SPRING}
              className="flex items-center gap-2 rounded-full bg-card px-3.5 py-1 text-card-foreground shadow-xs ring-1 ring-border"
            >
              <Users aria-hidden="true" className="size-4 shrink-0 text-foreground opacity-75" strokeWidth={1.75} />
              <p className="whitespace-nowrap text-[length:var(--text-label)] leading-[1.5]">Why join us</p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4">
            {WHY_JOIN_ITEMS.map((item, index) => (
              <motion.div
                key={item.number}
                initial={reduce ? false : { opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ ...SPRING, delay: index * 0.1 }}
                className="relative flex flex-col rounded-[var(--radius-card)] border border-border bg-card p-[clamp(1.5rem,2.5vw,2rem)] text-card-foreground shadow-xs"
              >
                <div className="flex flex-col gap-4">
                  <span className="flex size-10 items-center justify-center rounded-full bg-accent font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-bold text-accent-foreground shadow-xs">
                    {item.number}
                  </span>
                  <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
                    {item.title}
                  </h2>
                  <p className="text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions / Roles Section */}
      <section
        id="open-positions"
        aria-label="Roles we hire for"
        className="mx-auto mt-[var(--section-space)] w-[var(--container)] scroll-mt-24"
      >
        <div className="flex flex-col gap-[clamp(2.5rem,4vw,3.5rem)]">
          <div className="flex flex-col items-center gap-4 text-center">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={SPRING}
              className="flex items-center gap-2 rounded-full bg-card px-3.5 py-1 text-card-foreground shadow-xs ring-1 ring-border"
            >
              <Briefcase aria-hidden="true" className="size-4 shrink-0 text-foreground opacity-75" strokeWidth={1.75} />
              <p className="whitespace-nowrap text-[length:var(--text-label)] leading-[1.5]">Open Positions</p>
            </motion.div>

            <MakroTitle
              text="Roles we hire for"
              className="max-w-[18em] text-[length:var(--text-h1)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground"
            />

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ ...SPRING, delay: 0.1 }}
              className="max-w-[38rem] text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground"
            >
              We add people as new practices join us. Apply for the role that fits you and we&apos;ll contact you when it opens.
            </motion.p>
          </div>

          <div
            role="radiogroup"
            aria-label="Roles we hire for"
            className="grid grid-cols-1 items-stretch gap-[var(--gap)] lg:grid-cols-3"
          >
            {ROLES.map((role, index) => {
              const isSelected = role.id === selectedRoleId;
              return (
                <motion.div
                  key={role.id}
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={0}
                  onClick={() => setSelectedRoleId(role.id)}
                  onKeyDown={(event) => handleRoleKeyDown(event, role.id)}
                  initial={reduce ? false : { opacity: 0, y: 48 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={{ ...SPRING, delay: index * 0.08 }}
                  className={`relative flex cursor-pointer flex-col rounded-[var(--radius-card)] border p-[clamp(1.5rem,2.5vw,2.25rem)] text-left transition-[background-color,border-color,box-shadow,color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                    isSelected
                      ? "border-deep bg-deep text-deep-foreground shadow-md ring-2 ring-accent/60"
                      : "border-border bg-card text-card-foreground shadow-xs hover:border-foreground/30"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[length:var(--text-small)] font-medium leading-[1.4] ${
                        isSelected
                          ? "bg-accent text-accent-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {ROLE_TAG}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${
                        isSelected ? "bg-accent text-accent-foreground" : "text-muted-foreground/50"
                      }`}
                    >
                      {isSelected ? (
                        <Check className="size-3.5" strokeWidth={2.5} />
                      ) : (
                        <Circle className="size-5" strokeWidth={1.5} />
                      )}
                    </span>
                  </div>

                  <h3
                    className={`mt-5 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] [overflow-wrap:anywhere] ${
                      isSelected ? "text-deep-foreground" : "text-foreground"
                    }`}
                  >
                    {role.title}
                  </h3>

                  <div className="mt-5 space-y-1.5">
                    <p
                      className={`text-[length:var(--text-small)] font-semibold uppercase tracking-wider ${
                        isSelected ? "text-accent" : "text-muted-foreground"
                      }`}
                    >
                      Overview
                    </p>
                    <p
                      className={`text-[length:var(--text-body)] leading-[1.55] ${
                        isSelected ? "text-deep-foreground/90" : "text-muted-foreground"
                      }`}
                    >
                      {role.overview}
                    </p>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    <p
                      className={`text-[length:var(--text-small)] font-semibold uppercase tracking-wider ${
                        isSelected ? "text-accent" : "text-muted-foreground"
                      }`}
                    >
                      Responsibilities
                    </p>
                    <ul className="space-y-2">
                      {role.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[length:var(--text-body)] leading-[1.5]"
                        >
                          <Check
                            aria-hidden="true"
                            className={`mt-0.5 size-4 shrink-0 ${
                              isSelected ? "text-accent" : "text-foreground"
                            }`}
                            strokeWidth={2}
                          />
                          <span className={isSelected ? "text-deep-foreground/90" : "text-foreground"}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`mt-5 space-y-2.5 border-t pt-5 ${
                      isSelected ? "border-deep-foreground/15" : "border-border"
                    }`}
                  >
                    <p
                      className={`text-[length:var(--text-small)] font-semibold uppercase tracking-wider ${
                        isSelected ? "text-accent" : "text-muted-foreground"
                      }`}
                    >
                      Requirements
                    </p>
                    <ul className="space-y-2">
                      {ROLE_REQUIREMENTS.map((req) => (
                        <li
                          key={req}
                          className="flex items-start gap-2.5 text-[length:var(--text-body)] leading-[1.5]"
                        >
                          <Check
                            aria-hidden="true"
                            className={`mt-0.5 size-4 shrink-0 ${
                              isSelected ? "text-accent" : "text-foreground"
                            }`}
                            strokeWidth={2}
                          />
                          <span className={isSelected ? "text-deep-foreground/85" : "text-muted-foreground"}>
                            {req}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section
        id="apply"
        aria-label="Apply for a role"
        className="mx-auto mt-[var(--section-space)] w-[var(--container)] max-w-[48rem] scroll-mt-24"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={SPRING}
          className="flex min-w-0 flex-col rounded-[var(--radius-card)] bg-deep p-2 text-deep-foreground"
        >
          <div className="flex min-w-0 flex-col rounded-[calc(var(--radius-card)-0.5rem)] bg-card px-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(1.5rem,3.5vw,3rem)] text-card-foreground">
            <div className="mb-8 flex flex-col items-center gap-3 text-center">
              <MakroTitle
                text="Apply for a role"
                className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground"
              />
              <p className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full bg-muted px-4 py-1.5 text-[length:var(--text-label)] leading-[1.4] text-muted-foreground">
                <span>Applying for:</span>
                <span className="font-semibold text-foreground">{selectedRole.title}</span>
              </p>
            </div>

            {form.sent ? (
              <motion.div
                role="status"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={SPRING}
                className="flex flex-col items-center rounded-[var(--radius-image)] border border-accent/40 bg-accent/20 p-8 text-center text-foreground"
              >
                <CheckCircle2 aria-hidden="true" className="mb-4 size-12 text-foreground" strokeWidth={1.5} />
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.25]">
                  Application submitted
                </h3>
                <p className="mt-2 max-w-[28rem] text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
                  Thank you for applying to Healthcare Business Ops. We&apos;ll contact you when this role opens.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={form.onSubmit} className="flex flex-col gap-[clamp(1.5rem,2.6vw,2rem)]">
                {form.honeypot}
                <input type="hidden" name="role" value={selectedRole.title} />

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
                      placeholder="you@email.com"
                      disabled={form.sending}
                      className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                  <label htmlFor={`${uid}-phone`} className="text-[length:var(--text-body)] leading-[1.5] text-foreground">
                    Phone Number
                  </label>
                  <input
                    id={`${uid}-phone`}
                    type="tel"
                    name="phone"
                    required
                    autoComplete="tel"
                    disabled={form.sending}
                    className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                  />
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                  <label htmlFor={`${uid}-resume-link`} className="text-[length:var(--text-body)] leading-[1.5] text-foreground">
                    Resume or LinkedIn link
                  </label>
                  <input
                    id={`${uid}-resume-link`}
                    type="text"
                    inputMode="url"
                    name="resume_link"
                    required
                    placeholder="paste a Google Drive, Dropbox or LinkedIn link"
                    disabled={form.sending}
                    className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                  />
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
                    placeholder="Tell us about your healthcare administration experience and the EHRs you have used"
                    disabled={form.sending}
                    className="w-full min-w-0 resize-none border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] leading-[1.5] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                  />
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
