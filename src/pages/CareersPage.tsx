import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Briefcase, CheckCircle2, Clock, MapPin, Sparkles, Send, Users } from "lucide-react";
import MakroTitle from "@/components/kit/MakroTitle";
import Reveal from "@/components/kit/Reveal";
import { useSiteForm } from "@/components/kit/submitForm";

interface Position {
  id: string;
  title: string;
  specialty: string;
  type: string;
  location: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
}

const POSITIONS: Position[] = [
  {
    id: "bh-mgr",
    title: "Behavioral Health Practice Manager",
    specialty: "Behavioral Health Focus",
    type: "Full-time",
    location: "Remote (US)",
    description: "Lead operational administration for our growing roster of Behavioral Health practices. Oversight of patient intake, EHR scheduling rotas, prior authorizations, and therapy billing.",
    responsibilities: [
      "Oversee day-to-day administrative workflows for mental health & therapy practices",
      "Manage patient intake queues and insurance prior authorization verification",
      "Coordinate provider schedules, session rotas, and EHR documentation compliance",
      "Serve as primary liaison between clinical staff and administrative team"
    ],
    requirements: [
      "3+ years experience in healthcare administration or medical practice management",
      "Deep familiarity with Behavioral Health EHR systems and therapy billing codes",
      "Strong organizational, communication, and team management skills",
      "HIPAA compliance training certification (or willingness to complete upon hire)"
    ]
  },
  {
    id: "glp1-ops",
    title: "GLP-1 & Hormonal Clinic Care Coordinator",
    specialty: "Weight Loss & Hormonal Focus",
    type: "Full-time",
    location: "Remote (US)",
    description: "Manage patient onboarding, lab coordination, dosage tracking reminders, and prescription workflows for specialized GLP-1 weight loss and hormonal health practices.",
    responsibilities: [
      "Guide new GLP-1 and hormone therapy patients through onboarding and consent",
      "Coordinate lab order tracking, prescription fulfillment, and dosage reminders",
      "Handle patient inquiry triage and appointment scheduling",
      "Maintain precise patient tracking logs and membership subscription statuses"
    ],
    requirements: [
      "2+ years experience in outpatient clinical ops, wellness, or hormonal care practices",
      "High attention to detail and customer care excellence",
      "Proficiency with modern healthcare communication and scheduling platforms",
      "Experience handling recurring patient management systems"
    ]
  },
  {
    id: "fm-coord",
    title: "Functional Medicine Administrative Coordinator",
    specialty: "Functional Medicine Focus",
    type: "Full-time",
    location: "Remote (US)",
    description: "Support Functional Medicine clinics with complex patient intake histories, specialty lab tracking, extended consultation rotas, and hybrid billing models.",
    responsibilities: [
      "Process complex functional health history intake packets and specialty lab orders",
      "Schedule extended 60/90 minute physician consults and follow-up sessions",
      "Coordinate cash-pay and insurance claim filing procedures",
      "Maintain clinic inventory tracking and supplement order workflows"
    ],
    requirements: [
      "2+ years working in Functional, Integrative, or Cash-Based Medical practices",
      "Familiarity with specialty lab panels (Dutch, GI-MAP, Genova, etc.) is a plus",
      "Strong technical literacy with EHR and telehealth software",
      "Empathetic, structured communication style"
    ]
  },
  {
    id: "billing-spec",
    title: "Specialty Practice Billing & Intake Specialist",
    specialty: "Cross-Specialty Operations",
    type: "Full-time / Part-time",
    location: "Remote (US)",
    description: "Execute billing verification, claim submissions, patient eligibility checks, and intake processing across our specialized practice focus areas.",
    responsibilities: [
      "Verify insurance coverage and benefit eligibility prior to patient appointments",
      "Submit claims and manage claim denial appeals for specialty practices",
      "Audit intake documentation for completeness and HIPAA compliance",
      "Assist practice owners with monthly revenue cycle reporting"
    ],
    requirements: [
      "Certified Professional Coder (CPC) or 3+ years in medical billing/intake",
      "Proven track record with Behavioral Health or Specialty Care claims",
      "Strong knowledge of CPT, ICD-10, and modifier coding",
      "Detail-oriented mindset with high analytical capability"
    ]
  }
];

const BENEFITS = [
  {
    title: "100% Remote Flexibility",
    description: "Work from the comfort of your home office anywhere in the United States with standard operating hours."
  },
  {
    title: "Specialty Practice Training",
    description: "Gain deep operational expertise in the fastest growing medical sectors: Behavioral Health, Functional Medicine, and GLP-1 clinics."
  },
  {
    title: "Competitive Compensation & Benefits",
    description: "Attractive salary packages, health benefit stipends, paid time off, and annual performance bonuses."
  },
  {
    title: "Career Growth Path",
    description: "We promote from within as our client base expands, providing clear opportunities to advance into senior practice manager roles."
  }
];

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function CareersPage() {
  const reduce = useReducedMotion();
  const [selectedPosition, setSelectedPosition] = useState<string>("bh-mgr");
  const form = useSiteForm();

  const currentJob = POSITIONS.find((p) => p.id === selectedPosition) || POSITIONS[0];

  return (
    <div className="relative isolate min-h-svh bg-background text-foreground pb-[var(--section-space)] pt-[clamp(6.5rem,9vw,8.5rem)]">
      {/* Hero Section */}
      <section className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center">
        <Reveal variant="up" delay={0.1}>
          <div className="flex max-w-full items-center gap-2 rounded-full bg-card px-[0.875rem] py-[0.375rem] text-card-foreground shadow-xs ring-1 ring-border">
            <Sparkles className="size-4 shrink-0 text-foreground opacity-75" />
            <p className="truncate text-[length:var(--text-label)] leading-[1.5]">Careers at Healthcare Business Ops</p>
          </div>
        </Reveal>

        <MakroTitle
          tag="h1"
          text="Join Our Team of Healthcare Operations Experts"
          immediate
          byLine
          delay={0.2}
          className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[13em] text-[length:var(--text-display)] leading-[1.2] tracking-[var(--heading-tracking)]"
        />

        <Reveal variant="up" delay={0.35} className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[32rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
          We are constantly hiring dedicated administrative talent to support Behavioral Health practices, Functional Medicine clinics, and Weight Loss/GLP-1 hormonal centers.
        </Reveal>

        <Reveal variant="up" delay={0.45} className="mt-[clamp(1.75rem,3.4vw,3rem)] flex flex-wrap items-center justify-center gap-x-4 gap-y-5">
          <a href="#open-positions" className="btn-primary btn-lg">
            View Open Positions
          </a>
          <a href="#why-join" className="btn-secondary btn-lg bg-card">
            Why Work With Us
          </a>
        </Reveal>
      </section>

      {/* Benefits Section */}
      <section id="why-join" className="mx-auto mt-[var(--section-space)] w-[var(--container)]">
        <div className="flex min-w-0 flex-col rounded-[var(--radius-card)] bg-deep p-2 text-deep-foreground">
          <div className="rounded-[calc(var(--radius-card)-0.5rem)] bg-deep p-[clamp(1.5rem,3.5vw,3.5rem)]">
            <div className="mb-[clamp(2rem,4vw,3rem)] max-w-[28rem]">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[length:var(--text-label)] text-accent font-medium backdrop-blur-xs">
                <Users className="size-3.5 shrink-0" />
                <span>Why Join Us</span>
              </div>
              <MakroTitle
                text="Empowering Your Healthcare Career"
                className="text-[length:var(--text-h2)] leading-[1.25] text-white"
              />
            </div>

            <div className="grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4">
              {BENEFITS.map((b, i) => (
                <motion.div
                  key={i}
                  initial={reduce ? false : { opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={{ ...spring, delay: i * 0.1 }}
                  className="flex flex-col gap-3 rounded-[var(--radius-image)] bg-white/10 p-6 backdrop-blur-md text-white border border-white/10"
                >
                  <div className="flex size-10 items-center justify-center rounded-full bg-accent text-accent-foreground font-semibold text-[length:var(--text-body)]">
                    {i + 1}
                  </div>
                  <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-medium leading-[1.3]">
                    {b.title}
                  </h3>
                  <p className="text-[length:var(--text-small)] text-white/80 leading-[1.5]">
                    {b.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section id="open-positions" className="mx-auto mt-[var(--section-space)] w-[var(--container)]">
        <div className="mb-[clamp(2.5rem,5vw,3.5rem)] flex flex-col items-center text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-card px-[0.875rem] py-[0.375rem] text-card-foreground shadow-xs ring-1 ring-border">
            <Briefcase className="size-4 shrink-0 text-foreground opacity-75" />
            <span className="text-[length:var(--text-label)] leading-[1.5]">Active Openings</span>
          </div>
          <MakroTitle
            text="Explore Our Current Opportunities"
            className="max-w-[16em] text-[length:var(--text-h1)] leading-[1.2]"
          />
          <p className="mt-3 max-w-[30rem] text-[length:var(--text-body-lg)] text-muted-foreground">
            Select a role below to view full details and submit your application.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-[19rem_1fr]">
          {/* Position Selector Tabs */}
          <div className="flex flex-col gap-3">
            {POSITIONS.map((pos) => (
              <button
                key={pos.id}
                type="button"
                onClick={() => setSelectedPosition(pos.id)}
                className={`flex flex-col gap-1.5 text-left p-5 rounded-[var(--radius-image)] border transition-all duration-200 cursor-pointer ${
                  selectedPosition === pos.id
                    ? "bg-card text-card-foreground border-border shadow-md ring-1 ring-border"
                    : "bg-card/50 hover:bg-card text-muted-foreground hover:text-foreground border-transparent"
                }`}
              >
                <span className="text-[length:var(--text-small)] font-medium text-muted-foreground">{pos.specialty}</span>
                <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-medium leading-[1.3] text-foreground">
                  {pos.title}
                </span>
                <div className="flex items-center gap-3 mt-1 text-[length:var(--text-small)] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="size-3.5" />
                    {pos.type}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3.5" />
                    {pos.location}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Position Detail Card */}
          <div className="rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,3vw,2.5rem)] text-card-foreground shadow-xs border border-border">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
              <div>
                <span className="inline-block rounded-full bg-muted px-3 py-1 text-[length:var(--text-small)] font-medium text-muted-foreground">
                  {currentJob.specialty}
                </span>
                <h2 className="mt-3 font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-[1.25] text-foreground">
                  {currentJob.title}
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-[length:var(--text-body)] text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="size-4" />
                    {currentJob.type}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="size-4" />
                    {currentJob.location}
                  </span>
                </div>
              </div>
              <a href="#apply" className="btn-primary">
                Apply for this Role
              </a>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] mb-2 text-foreground">
                  Role Overview
                </h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.6]">
                  {currentJob.description}
                </p>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] mb-3 text-foreground">
                  Key Responsibilities
                </h3>
                <ul className="space-y-2.5">
                  {currentJob.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[length:var(--text-body)] text-muted-foreground leading-[1.5]">
                      <CheckCircle2 className="size-4.5 mt-0.5 shrink-0 text-foreground" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] mb-3 text-foreground">
                  Requirements & Qualifications
                </h3>
                <ul className="space-y-2.5">
                  {currentJob.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[length:var(--text-body)] text-muted-foreground leading-[1.5]">
                      <CheckCircle2 className="size-4.5 mt-0.5 shrink-0 text-foreground" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section id="apply" className="mx-auto mt-[var(--section-space)] max-w-[48rem] w-[var(--container)]">
        <div className="flex min-w-0 flex-col rounded-[var(--radius-card)] bg-deep p-2 text-deep-foreground">
          <div className="flex min-w-0 flex-col rounded-[calc(var(--radius-card)-0.5rem)] bg-card px-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(1.5rem,3.5vw,3rem)] text-card-foreground">
            <div className="mb-8 text-center">
              <span className="text-[length:var(--text-label)] font-medium text-muted-foreground">Join Our Team</span>
              <MakroTitle
                text="Submit Your Application"
                className="mt-1 text-[length:var(--text-h2)] leading-[1.2] text-foreground"
              />
              <p className="mt-2 text-[length:var(--text-body)] text-muted-foreground">
                Applying for: <strong className="text-foreground">{currentJob.title}</strong>
              </p>
            </div>

            {form.sent ? (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={spring}
                className="flex flex-col items-center text-center p-8 rounded-[var(--radius-image)] bg-accent/20 border border-accent/40 text-foreground"
              >
                <CheckCircle2 className="size-12 text-foreground mb-4" />
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)]">
                  Application Submitted Successfully!
                </h3>
                <p className="mt-2 text-[length:var(--text-body)] text-muted-foreground max-w-[28rem]">
                  Thank you for applying for <strong className="text-foreground">{currentJob.title}</strong>. Our hiring manager will review your qualifications and get back to you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={form.onSubmit} className="flex flex-col gap-[clamp(1.25rem,2.5vw,2rem)]">
                {form.honeypot}
                <input type="hidden" name="position" value={currentJob.title} />

                <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.5vw,2rem)] sm:grid-cols-2">
                  <div className="flex min-w-0 flex-col gap-2">
                    <label htmlFor="applicant-name" className="text-[length:var(--text-body)] leading-[1.5] text-foreground">
                      Full Name *
                    </label>
                    <input
                      id="applicant-name"
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Alex Morgan"
                      disabled={form.sending}
                      className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col gap-2">
                    <label htmlFor="applicant-email" className="text-[length:var(--text-body)] leading-[1.5] text-foreground">
                      Email Address *
                    </label>
                    <input
                      id="applicant-email"
                      type="email"
                      name="email"
                      required
                      placeholder=""
                      disabled={form.sending}
                      className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.5vw,2rem)] sm:grid-cols-2">
                  <div className="flex min-w-0 flex-col gap-2">
                    <label htmlFor="applicant-phone" className="text-[length:var(--text-body)] leading-[1.5] text-foreground">
                      Phone Number *
                    </label>
                    <input
                      id="applicant-phone"
                      type="tel"
                      name="phone"
                      required
                      placeholder=""
                      disabled={form.sending}
                      className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col gap-2">
                    <label htmlFor="applicant-linkedin" className="text-[length:var(--text-body)] leading-[1.5] text-foreground">
                      LinkedIn / Resume Link
                    </label>
                    <input
                      id="applicant-linkedin"
                      type="url"
                      name="linkedin"
                      placeholder="https://linkedin.com/in/username"
                      disabled={form.sending}
                      className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                  <label htmlFor="applicant-experience" className="text-[length:var(--text-body)] leading-[1.5] text-foreground">
                    Relevant Experience & Introduction *
                  </label>
                  <textarea
                    id="applicant-experience"
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us about your healthcare administration background, EHR software experience, and why you're interested in joining Healthcare Business Ops."
                    disabled={form.sending}
                    className="w-full min-w-0 resize-none border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] leading-[1.5] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                  />
                </div>

                {form.failed && (
                  <p className="text-red-500 text-[length:var(--text-small)]">
                    Submission failed. Please check your information and try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={form.sending}
                  className="btn-primary mt-3 flex items-center justify-center gap-2 cursor-pointer w-full disabled:opacity-60"
                >
                  {form.sending ? (
                    "Submitting Application..."
                  ) : (
                    <>
                      <Send className="size-4" />
                      <span>Submit Application for {currentJob.title}</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
