import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import Icon from "@/components/kit/Icon";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type WorkflowStep = {
  number: string;
  title: string;
  description: string;
};

type WorkflowFourStepsProps = {
  tag?: string;
  title?: string;
  steps: WorkflowStep[];
  className?: string;
};

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function WorkflowFourSteps({
  tag = "How It Works",
  title = "Four steps to a covered front desk",
  steps,
  className,
}: WorkflowFourStepsProps) {
  const reduce = useReducedMotion();

  return (
    <section className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,4vw,3.5rem)]">
        <div className="flex flex-col items-center gap-4 text-center">
          {tag && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={SPRING}
              className="flex items-center gap-2 rounded-full bg-card px-3.5 py-1 text-card-foreground shadow-xs ring-1 ring-border"
            >
              <Icon name="list-checks" aria-hidden="true" className="size-4 shrink-0 text-foreground opacity-75" strokeWidth={1.75} />
              <p className="whitespace-nowrap text-[length:var(--text-label)] leading-[1.5]">{tag}</p>
            </motion.div>
          )}
          {title && (
            <MakroTitle
              text={title}
              className="max-w-[18em] text-[length:var(--text-h1)] leading-[1.2] tracking-[-0.04em]"
            />
          )}
        </div>

        <div className="grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ ...SPRING, delay: index * 0.1 }}
              className="relative flex flex-col justify-between rounded-[var(--radius-card)] border border-border bg-card p-[clamp(1.5rem,2.5vw,2rem)] text-card-foreground shadow-xs"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-full bg-accent font-[family-name:var(--font-heading)] font-bold text-[length:var(--text-body-lg)] text-accent-foreground shadow-xs">
                    {step.number}
                  </span>
                  <span className="text-[length:var(--text-small)] font-medium uppercase tracking-wider text-muted-foreground/70">
                    Step {step.number}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-semibold leading-[1.25] text-foreground">
                  {step.title}
                </h3>
                <p className="text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
