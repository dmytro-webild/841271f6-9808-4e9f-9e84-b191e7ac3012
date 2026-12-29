import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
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

type ScrollState = {
  scrollable: boolean;
  canPrev: boolean;
  canNext: boolean;
};

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;
const CARD_GAP = 16;

export default function ClientStoriesSection({
  tag,
  title,
  featured,
  items,
  ariaLabel,
  className,
}: ClientStoriesSectionProps) {
  const reduce = useReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [scrollState, setScrollState] = useState<ScrollState>({
    scrollable: false,
    canPrev: false,
    canNext: false,
  });

  const stories = [
    {
      videoSrc: featured.videoSrc,
      text: featured.caption,
      isQuote: false,
      name: featured.name,
      line: featured.line,
    },
    ...items.map((item) => ({
      videoSrc: item.videoSrc,
      text: item.quote,
      isQuote: true,
      name: item.name,
      line: item.line,
    })),
  ];

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const scrollable = maxScroll > 2;
    setScrollState({
      scrollable,
      canPrev: scrollable && el.scrollLeft > 2,
      canNext: scrollable && el.scrollLeft < maxScroll - 2,
    });
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    const track = trackRef.current;
    if (!el) return;

    updateScrollState();

    const handleScroll = () => updateScrollState();
    el.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateScrollState);

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateScrollState)
        : null;
    observer?.observe(el);
    if (track) observer?.observe(track);

    return () => {
      el.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateScrollState);
      observer?.disconnect();
    };
  }, [updateScrollState]);

  const scrollByCard = useCallback(
    (direction: -1 | 1) => {
      const el = scrollerRef.current;
      const track = trackRef.current;
      if (!el) return;

      const firstCard = track?.querySelector("li");
      const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 340;
      const step = cardWidth + CARD_GAP;

      el.scrollBy({
        left: direction * step,
        behavior: reduce ? "auto" : "smooth",
      });
    },
    [reduce]
  );

  return (
    <section
      aria-label={ariaLabel ?? tag ?? title}
      className={cn(
        "relative bg-background py-[clamp(2.5rem,4vw,3.5rem)] text-foreground",
        className
      )}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={SPRING}
          className="mb-3 whitespace-nowrap rounded-full bg-card px-[14px] py-[6px] text-[length:var(--text-label)] leading-[1.5] text-card-foreground shadow-xs ring-1 ring-border"
        >
          {tag}
        </motion.p>

        <MakroTitle
          text={title}
          className="max-w-[18ch] text-center text-[length:var(--text-h2)] leading-[1.25] tracking-[-0.03em]"
        />
      </div>

      <div
        ref={scrollerRef}
        className="mt-[clamp(1.5rem,2.5vw,2rem)] w-full overflow-x-auto overflow-y-hidden scroll-px-[var(--gutter)] snap-x snap-mandatory py-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <ul
          ref={trackRef}
          className="mx-auto flex w-max flex-nowrap items-stretch gap-4 px-[var(--gutter)]"
        >
          {stories.map((story) => (
            <li
              key={story.name}
              className="flex w-[82vw] max-w-[340px] shrink-0 snap-start sm:w-[340px]"
            >
              <article className="flex w-full flex-col rounded-[var(--radius-card)] bg-card p-4 text-card-foreground shadow-xs ring-1 ring-border">
                <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-[var(--radius-image)] bg-foreground">
                  <iframe
                    src={story.videoSrc}
                    title={`Video testimonial from ${story.name}`}
                    loading="lazy"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    className="absolute left-0 top-0 block h-[200%] w-[200%] origin-[0_0] [transform:scale(0.5)] border-0 bg-foreground"
                  />
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between gap-4 px-1 pb-1">
                  {story.isQuote ? (
                    <blockquote className="text-[length:var(--text-body)] leading-[1.5] text-foreground [overflow-wrap:anywhere]">
                      {story.text}
                    </blockquote>
                  ) : (
                    <p className="text-[length:var(--text-body)] leading-[1.5] text-muted-foreground [overflow-wrap:anywhere]">
                      {story.text}
                    </p>
                  )}

                  <div>
                    <p className="text-[length:var(--text-body)] font-bold leading-[1.35] text-foreground [overflow-wrap:anywhere]">
                      {story.name}
                    </p>
                    <p className="mt-0.5 text-[length:var(--text-small)] leading-[1.4] text-muted-foreground [overflow-wrap:anywhere]">
                      {story.line}
                    </p>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      {scrollState.scrollable && (
        <div className="mx-auto mt-5 flex w-[var(--container)] items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous testimonials"
            disabled={!scrollState.canPrev}
            onClick={() => scrollByCard(-1)}
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-card text-foreground shadow-xs ring-1 ring-border transition-[background-color,color,box-shadow,opacity] duration-200 hover:bg-accent hover:text-accent-foreground hover:ring-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default disabled:opacity-35 disabled:hover:bg-card disabled:hover:text-foreground disabled:hover:ring-border"
          >
            <ArrowLeft aria-hidden="true" className="size-5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label="Next testimonials"
            disabled={!scrollState.canNext}
            onClick={() => scrollByCard(1)}
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-card text-foreground shadow-xs ring-1 ring-border transition-[background-color,color,box-shadow,opacity] duration-200 hover:bg-accent hover:text-accent-foreground hover:ring-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default disabled:opacity-35 disabled:hover:bg-card disabled:hover:text-foreground disabled:hover:ring-border"
          >
            <ArrowRight aria-hidden="true" className="size-5" strokeWidth={1.5} />
          </button>
        </div>
      )}
    </section>
  );
}
