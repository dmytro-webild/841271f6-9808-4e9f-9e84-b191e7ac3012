import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type FeaturedClientStory = {
  videoSrc: string;
  name: string;
  line: string;
  caption: string;
};

export type ClientStoryCard = {
  videoSrc: string;
  quote: string;
  name: string;
  line: string;
};

type ClientStoriesSectionProps = {
  tag: string;
  title: string;
  featured: FeaturedClientStory;
  items: ClientStoryCard[];
  ariaLabel?: string;
  className?: string;
};

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function ClientStoriesSection({
  tag,
  title,
  featured,
  items,
  ariaLabel,
  className,
}: ClientStoriesSectionProps) {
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
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={SPRING}
          className="mb-[20px] whitespace-nowrap rounded-full bg-card px-[14px] py-[6px] text-[length:var(--text-label)] leading-[1.5] text-card-foreground shadow-xs ring-1 ring-border"
        >
          {tag}
        </motion.p>

        <MakroTitle
          text={title}
          className="max-w-[18ch] text-center text-[length:var(--text-h2)] leading-[1.25] tracking-[-0.03em]"
        />

        <div className="mt-[clamp(2.5rem,5vw,4rem)] flex w-full flex-col gap-[var(--gap)]">
          <article className="grid w-full grid-cols-1 items-center gap-[clamp(1.25rem,2.5vw,2rem)] rounded-[var(--radius-card)] bg-card p-[clamp(16px,2vw,24px)] text-card-foreground shadow-xs ring-1 ring-border lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="aspect-video w-full overflow-hidden rounded-[var(--radius-image)] bg-foreground">
              <iframe
                src={featured.videoSrc}
                title={`Video testimonial from ${featured.name}`}
                loading="lazy"
                allow="autoplay; fullscreen"
                allowFullScreen
                className="block size-full rounded-[var(--radius-image)] border-0 bg-foreground"
              />
            </div>

            <div className="flex flex-col justify-center px-[clamp(4px,1vw,16px)] py-[clamp(4px,1vw,12px)]">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground [overflow-wrap:anywhere]">
                {featured.name}
              </h3>
              <p className="mt-1.5 text-[length:var(--text-body-lg)] leading-[1.45] text-muted-foreground [overflow-wrap:anywhere]">
                {featured.line}
              </p>
              <p className="mt-4 text-[length:var(--text-small)] leading-[1.55] text-muted-foreground [overflow-wrap:anywhere]">
                {featured.caption}
              </p>
            </div>
          </article>

          <div className="grid w-full grid-cols-1 gap-[var(--gap)] lg:grid-cols-3">
            {items.map((item) => (
              <article
                key={item.name}
                className="flex h-full flex-col rounded-[var(--radius-card)] bg-card p-[clamp(16px,2vw,24px)] text-card-foreground shadow-xs ring-1 ring-border"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] bg-foreground">
                  <iframe
                    src={item.videoSrc}
                    title={`Video testimonial from ${item.name}`}
                    loading="lazy"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    className="block size-full rounded-[var(--radius-image)] border-0 bg-foreground"
                  />
                </div>

                <div className="mt-5 flex flex-1 flex-col justify-between gap-5 px-1 pb-1">
                  <blockquote className="text-[length:var(--text-body-lg)] leading-[1.55] text-foreground [overflow-wrap:anywhere]">
                    {item.quote}
                  </blockquote>
                  <div>
                    <p className="text-[length:var(--text-body)] font-bold leading-[1.4] text-foreground [overflow-wrap:anywhere]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-[length:var(--text-small)] leading-[1.45] text-muted-foreground [overflow-wrap:anywhere]">
                      {item.line}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
