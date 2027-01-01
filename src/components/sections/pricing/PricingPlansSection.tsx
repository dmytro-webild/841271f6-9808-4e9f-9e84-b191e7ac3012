import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import Icon from "@/components/kit/Icon";
import { Check } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type PricingPlan = {
  name: string;
  price: string;
  hours: string;
  bestFor: string;
  includes: string[];
  buttonText: string;
  buttonHref: string;
  isRecommended?: boolean;
};

type PricingPlansSectionProps = {
  tag?: string;
  title?: string;
  description?: string;
  plans: PricingPlan[];
  footerNote?: string;
  className?: string;
};

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function PricingPlansSection({
  tag = "Pricing",
  title = "Simple monthly plans",
  description = "Choose the hours you need. Every plan includes a trained coordinator, a backup, daily reports and a signed BAA.",
  plans,
  footerNote = "Plans run month to month. EHR setup, workflow automation and website projects are quoted separately.",
  className,
}: PricingPlansSectionProps) {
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
              <Icon name="tag" aria-hidden="true" className="size-4 shrink-0 opacity-75" strokeWidth={1.75} />
              <p className="whitespace-nowrap text-[length:var(--text-label)] leading-[1.5]">{tag}</p>
            </motion.div>
          )}
          {title && (
            <MakroTitle
              text={title}
              className="max-w-[18em] text-[length:var(--text-h1)] leading-[1.2] tracking-[-0.04em]"
            />
          )}
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ ...SPRING, delay: 0.1 }}
              className="max-w-[36em] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
            >
              {description}
            </motion.p>
          )}
        </div>

        <div className="grid grid-cols-1 items-stretch gap-[var(--gap)] lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ ...SPRING, delay: index * 0.1 }}
              className={cn(
                "relative flex flex-col justify-between rounded-[var(--radius-card)] p-[clamp(1.5rem,2.5vw,2.25rem)] transition-all duration-300 border",
                plan.isRecommended
                  ? "bg-deep text-deep-foreground border-deep shadow-md ring-2 ring-accent/60"
                  : "bg-card text-card-foreground border-border shadow-xs"
              )}
            >
              {plan.isRecommended && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3.5 py-1 text-[length:var(--text-small)] font-semibold text-accent-foreground shadow-xs">
                  Recommended
                </div>
              )}

              <div className="flex flex-col gap-5">
                <div>
                  <h3 className={cn(
                    "font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-semibold leading-[1.2]",
                    plan.isRecommended ? "text-deep-foreground" : "text-foreground"
                  )}>
                    {plan.name}
                  </h3>
                  {(() => {
                    const priceMatch = plan.price.match(/^(.+?)\s+(a month)$/i);
                    return (
                      <div className="mt-3 flex flex-nowrap items-baseline gap-1.5 whitespace-nowrap">
                        <span className={cn(
                          "font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-bold leading-none tracking-tight",
                          plan.isRecommended ? "text-accent" : "text-foreground"
                        )}>
                          {priceMatch ? priceMatch[1] : plan.price}
                        </span>
                        {priceMatch && (
                          <span className={cn(
                            "text-[length:var(--text-small)] font-medium leading-none",
                            plan.isRecommended ? "text-deep-foreground/80" : "text-muted-foreground"
                          )}>
                            {priceMatch[2]}
                          </span>
                        )}
                      </div>
                    );
                  })()}
                  <p className={cn(
                    "mt-1 text-[length:var(--text-small)] font-medium",
                    plan.isRecommended ? "text-deep-foreground/80" : "text-muted-foreground"
                  )}>
                    Hours: {plan.hours}
                  </p>
                </div>

                <div className={cn(
                  "rounded-[var(--radius-image)] p-3 text-[length:var(--text-small)] leading-[1.4]",
                  plan.isRecommended ? "bg-white/10 text-deep-foreground/90" : "bg-muted text-muted-foreground"
                )}>
                  <span className={cn("font-semibold", plan.isRecommended ? "text-deep-foreground" : "text-foreground")}>Best for:</span> {plan.bestFor}
                </div>

                <div className="space-y-3 pt-2">
                  <p className={cn(
                    "text-[length:var(--text-small)] font-semibold uppercase tracking-wider",
                    plan.isRecommended ? "text-deep-foreground/70" : "text-muted-foreground"
                  )}>
                    Includes:
                  </p>
                  <ul className="space-y-2.5">
                    {plan.includes.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-2.5 text-[length:var(--text-body)] leading-[1.5]">
                        <Check className={cn(
                          "mt-0.5 size-4.5 shrink-0",
                          plan.isRecommended ? "text-accent" : "text-foreground"
                        )} />
                        <span className={plan.isRecommended ? "text-deep-foreground/90" : "text-foreground"}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-4">
                <a
                  href={plan.buttonHref}
                  target={/^https?:\/\//i.test(plan.buttonHref) ? "_blank" : undefined}
                  rel={/^https?:\/\//i.test(plan.buttonHref) ? "noopener noreferrer" : undefined}
                  className={cn(
                    "w-full justify-center",
                    plan.isRecommended ? "btn-primary btn-lime" : "btn-primary"
                  )}
                >
                  {plan.buttonText}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {footerNote && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ ...SPRING, delay: 0.3 }}
            className="mx-auto max-w-[42rem] text-center text-[length:var(--text-small)] leading-[1.5] text-muted-foreground"
          >
            {footerNote}
          </motion.p>
        )}
      </div>
    </section>
  );
}
