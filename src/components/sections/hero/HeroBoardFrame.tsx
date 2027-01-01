import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { List } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type HeroCard = { title: string; description: string };

type HeroBoardFrameProps = {
  tag?: string;
  title: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  imageSrc?: string;
  imageAlt?: string;
  media?: ReactNode;
  cards?: HeroCard[];
  trustLine?: ReactNode;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;
const calm = { duration: 1.4, ease: [0.22, 1, 0.36, 1] } as const;
const BOARD_AT = 0.8;
const isExternalHref = (href: string) => /^https?:\/\//i.test(href);

const HeroBoardFrame = ({
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  imageSrc,
  imageAlt = "",
  media,
  cards = [],
  trustLine,
  introDelay = 0,
  ariaLabel,
  className,
}: HeroBoardFrameProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.6 });
  const imageY = useTransform(progress, [0, 1], ["0%", reduce ? "0%" : "2.5%"]);

  const appear = (y: number, delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { ...spring, delay: delay + introDelay } };

  return (
    <section
      ref={sectionRef}
      data-scene
      aria-label={ariaLabel ?? "Hero"}
      className={cn("relative isolate overflow-hidden bg-background pb-[var(--section-space)] pt-[clamp(6.5rem,9vw,8.5rem)] text-foreground", className)}
    >
      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {tag && (
          <motion.div {...appear(24, 0)} className="flex max-w-full items-center gap-[0.5rem] rounded-full bg-card px-[0.875rem] py-[0.375rem] text-card-foreground">
            <List aria-hidden="true" className="hidden size-4 shrink-0 opacity-75 sm:block" strokeWidth={1.5} />
            <p className="whitespace-nowrap text-[length:0.75rem] leading-[1.5] sm:truncate sm:text-[length:var(--text-label)]">{tag}</p>
          </motion.div>
        )}

        <MakroTitle
          tag="h1"
          text={title}
          immediate
          byLine
          delay={introDelay + 0.12}
          className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[12em] text-[length:var(--text-display)] leading-[1.25] tracking-[var(--heading-tracking)]"
        />

        {description && (
          <motion.p {...appear(48, 0.45)} className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[30rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
            {description}
          </motion.p>
        )}

        {(primaryButton || secondaryButton) && (
          <motion.div {...appear(48, 0.6)} className="mt-[clamp(1.75rem,3.4vw,3rem)] flex flex-wrap items-center justify-center gap-x-[1rem] gap-y-[1.25rem]">
            {primaryButton && (
              <a
                href={primaryButton.href}
                target={isExternalHref(primaryButton.href) ? "_blank" : undefined}
                rel={isExternalHref(primaryButton.href) ? "noopener noreferrer" : undefined}
                className="btn-primary btn-lg"
              >
                {primaryButton.text}
              </a>
            )}
            {secondaryButton && (
              <a
                href={secondaryButton.href}
                target={isExternalHref(secondaryButton.href) ? "_blank" : undefined}
                rel={isExternalHref(secondaryButton.href) ? "noopener noreferrer" : undefined}
                className="btn-secondary btn-lg bg-card"
              >
                {secondaryButton.text}
              </a>
            )}
          </motion.div>
        )}
      </div>

      <div className="relative mx-auto mt-[clamp(1.75rem,3vw,2.5rem)] w-[var(--container)]">
        <div
          data-hero-board
          className="grid grid-cols-1 items-stretch gap-[clamp(0.75rem,1.2vw,1rem)] rounded-[var(--radius-card)] lg:min-h-[420px] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, clipPath: "inset(6% 6% 6% 6% round 24px)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)" }}
            transition={{ ...calm, delay: introDelay + BOARD_AT }}
            className={cn(
              "relative overflow-hidden rounded-[var(--radius-card)] lg:h-auto lg:min-h-[420px]",
              media
                ? "min-h-[288px] sm:min-h-[300px]"
                : "h-[240px] bg-card sm:h-[300px]",
            )}
          >
            {media ? (
              media
            ) : imageSrc ? (
              <MotionMedia
                src={imageSrc}
                alt={imageAlt}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                style={{ y: imageY, scale: 1.06 }}
                className="absolute inset-0 size-full object-cover object-[50%_25%]"
              />
            ) : null}
          </motion.div>

          {cards.length > 0 && (
            <div className="grid grid-cols-1 gap-[clamp(0.75rem,1.2vw,1rem)] sm:grid-cols-2 lg:grid-rows-2">
              {cards.slice(0, 4).map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={reduce ? false : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: introDelay + BOARD_AT + 0.15 + i * 0.08 }}
                  className="flex h-full min-w-0 flex-col justify-center gap-2 rounded-[var(--radius-card)] bg-card p-[clamp(1rem,2vw,1.75rem)] text-card-foreground shadow-xs ring-1 ring-border"
                >
                  <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] leading-[1.25] tracking-[-0.02em] text-foreground text-balance sm:text-[length:var(--text-h3)]">
                    {card.title}
                  </h2>
                  <p className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground sm:text-[length:var(--text-body)]">
                    {card.description}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {trustLine && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: introDelay + BOARD_AT + 0.45 }}
            className="mt-5 text-center text-[length:var(--text-small)] leading-[1.6] text-muted-foreground sm:mt-6"
          >
            {trustLine}
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default HeroBoardFrame;
