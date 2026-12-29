import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type PracticeTypeCard = {
  title: string;
  description: string;
};

type WhoWeSupportSectionProps = {
  tag?: string;
  title: string;
  items: PracticeTypeCard[];
  ariaLabel?: string;
  className?: string;
};

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function WhoWeSupportSection({
  tag,
  title,
  items,
  ariaLabel,
  className,
}: WhoWeSupportSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label={ariaLabel ?? tag ?? title}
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
            transition={SPRING}
            className="mb-[20px] whitespace-nowrap rounded-full bg-card px-[14px] py-[6px] text-[length:var(--text-label)] leading-[1.5] text-card-foreground shadow-xs ring-1 ring-border"
          >
            {tag}
          </motion.p>
        )}

        <MakroTitle
          text={title}
          className="max-w-[18ch] text-center text-[length:var(--text-h2)] leading-[1.25] tracking-[-0.03em]"
        />

        {items.length > 0 && (
          <div className="mt-[clamp(2.5rem,5vw,4rem)] grid w-full grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item, index) => (
              <motion.div
                key={item.title}
                initial={reduce ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ ...SPRING, delay: (index % 4) * 0.08 }}
                className="flex h-full flex-col kit-card rounded-[var(--radius-card)] bg-card p-[clamp(20px,2.5vw,32px)] text-card-foreground shadow-xs ring-1 ring-border"
              >
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] leading-[1.35] tracking-[-0.01em] text-foreground [overflow-wrap:anywhere]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[length:var(--text-body)] leading-[1.55] text-muted-foreground [overflow-wrap:anywhere]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
