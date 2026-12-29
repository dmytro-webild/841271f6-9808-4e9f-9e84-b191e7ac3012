import { motion, useReducedMotion } from "motion/react";
import Icon from "@/components/kit/Icon";
import MakroTitle from "@/components/kit/MakroTitle";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TeamPoint = {
  title: string;
  description: string;
  icon?: string;
};

type OurTeamSectionProps = {
  tag?: string;
  title?: string;
  description1?: string;
  description2?: string;
  points?: TeamPoint[];
  className?: string;
};

const DEFAULT_POINTS: TeamPoint[] = [
  {
    icon: "shieldCheck",
    title: "HIPAA-trained",
    description:
      "Every team member completes HIPAA training before working with client information. We sign a Business Associate Agreement (BAA) with your practice first.",
  },
  {
    icon: "heart",
    title: "Trained for behavioral health",
    description:
      "We speak calmly with people who may be asking for help for the first time, and we know an intake from a medication check.",
  },
  {
    icon: "userCheck",
    title: "A specialist for each job",
    description:
      "Front desk, intake, scheduling and billing support are handled by people trained for that work.",
  },
];

export default function OurTeamSection({
  tag = "Our Team",
  title = "Meet the team behind your front desk",
  description1 = "Healthcare Business Ops is led by Fatima Ahsan. She has spent nine years in remote healthcare administration for US practices, and has run the front office of a 10-clinician counseling practice herself: scheduling, calls, billing and every insurance question that came up.",
  description2 = "We learn how your practice works and assign a trained team of specialists to handle your desk each day. You always have a dedicated coordinator you can reach directly.",
  points = DEFAULT_POINTS,
  className,
}: OurTeamSectionProps) {
  const reduce = useReducedMotion();
  const reveal = { type: "spring", bounce: 0.2, duration: 1 } as const;

  return (
    <section
      aria-label="Our Team"
      className={cn(
        "relative bg-background py-[var(--section-space)] text-foreground",
        className
      )}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {tag && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={reveal}
            className="mb-[20px] whitespace-nowrap rounded-full bg-card px-[14px] py-[6px] text-[length:var(--text-label)] leading-[1.5] text-card-foreground shadow-xs ring-1 ring-border"
          >
            {tag}
          </motion.p>
        )}

        <MakroTitle
          text={title}
          className="max-w-[18ch] text-center text-[length:var(--text-h2)] leading-[1.25] tracking-[-0.03em]"
        />

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ ...reveal, delay: 0.15 }}
          className="mt-[clamp(1.25rem,2.5vw,2rem)] max-w-[42rem] space-y-4 text-center text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
        >
          <p>{description1}</p>
          <p>{description2}</p>
        </motion.div>

        {points.length > 0 && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ ...reveal, delay: 0.25 }}
            className="mt-[clamp(2.5rem,5vw,4rem)] grid w-full grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-3"
          >
            {points.map((pt, index) => (
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{
                  ...reveal,
                  delay: (index % 3) * 0.1,
                }}
                className="flex flex-col kit-card rounded-[var(--radius-card)] bg-card p-[clamp(20px,2.5vw,32px)] text-card-foreground shadow-xs ring-1 ring-border"
              >
                {pt.icon && (
                  <div className="mb-4 flex size-11 items-center justify-center rounded-[var(--radius-image)] bg-background text-foreground ring-1 ring-border">
                    <Icon name={pt.icon} className="size-5 shrink-0" strokeWidth={1.5} />
                  </div>
                )}
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] tracking-[-0.02em] text-foreground">
                  {pt.title}
                </h3>
                <p className="mt-2 text-[length:var(--text-body)] leading-[1.55] text-muted-foreground [overflow-wrap:anywhere]">
                  {pt.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
