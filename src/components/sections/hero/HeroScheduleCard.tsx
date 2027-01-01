import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";

type ScheduleRow =
  | {
      time: string;
      kind: "booked";
      label: string;
    }
  | {
      time: string;
      kind: "gap";
      gapIndex: 1 | 2 | 3;
      emptyLabel: string;
      filledLabel: string;
    };

const SCHEDULE_ROWS: ScheduleRow[] = [
  { time: "9:00", kind: "booked", label: "In session" },
  {
    time: "10:00",
    kind: "gap",
    gapIndex: 1,
    emptyLabel: "No-show",
    filledLabel: "Filled from your waitlist",
  },
  { time: "11:00", kind: "booked", label: "In session" },
  {
    time: "1:00",
    kind: "gap",
    gapIndex: 2,
    emptyLabel: "Cancelled",
    filledLabel: "Rebooked",
  },
  {
    time: "2:00",
    kind: "gap",
    gapIndex: 3,
    emptyLabel: "New inquiry, no reply",
    filledLabel: "Intake booked",
  },
];

const COUNTER_LABELS = ["3 gaps", "2 gaps", "1 gap", "Full day"] as const;

const FIRST_FILL_MS = 1500;
const FILL_STEP_MS = 1200;
const HOLD_FULL_MS = 5000;
const FADE_BACK_MS = 650;

export default function HeroScheduleCard() {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, amount: 0.2 });

  const [filledCount, setFilledCount] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (reduce || !inView) return;

    const timers: number[] = [];

    const scheduleCycle = () => {
      timers.push(window.setTimeout(() => setFilledCount(1), FIRST_FILL_MS));
      timers.push(window.setTimeout(() => setFilledCount(2), FIRST_FILL_MS + FILL_STEP_MS));
      timers.push(window.setTimeout(() => setFilledCount(3), FIRST_FILL_MS + FILL_STEP_MS * 2));
      timers.push(
        window.setTimeout(
          () => setFading(true),
          FIRST_FILL_MS + FILL_STEP_MS * 2 + HOLD_FULL_MS,
        ),
      );
      timers.push(
        window.setTimeout(() => {
          setFilledCount(0);
          setFading(false);
          scheduleCycle();
        }, FIRST_FILL_MS + FILL_STEP_MS * 2 + HOLD_FULL_MS + FADE_BACK_MS),
      );
    };

    scheduleCycle();

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [inView, reduce]);

  const effectiveFilled = reduce ? 3 : filledCount;
  const effectiveFading = reduce ? false : fading;
  const isFull = effectiveFilled === 3 && !effectiveFading;
  const counterIndex = effectiveFading ? 0 : effectiveFilled;

  return (
    <div
      ref={cardRef}
      role="region"
      aria-label="Example schedule: three gaps in a day are filled"
      className="flex h-full min-h-[288px] w-full flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-[#1F2A26] px-3.5 py-4 text-white sm:min-h-[300px] sm:px-4 lg:min-h-[420px] lg:p-5 xl:p-6"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[12px] font-medium leading-none tracking-[-0.01em] text-white sm:text-[13px] xl:text-[15px]">
          A Tuesday at your practice
        </p>

        <div
          aria-hidden="true"
          className="relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full px-2.5 py-1 text-[11px] font-medium leading-none tabular-nums xl:px-3 xl:py-1.5 xl:text-[12px]"
        >
          <span
            className="pointer-events-none absolute inset-0 rounded-full bg-[#33433C]"
            aria-hidden="true"
          />
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{ opacity: isFull ? 1 : 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: effectiveFading ? 0.55 : 0.4, ease: [0.22, 1, 0.36, 1] }
            }
            className="pointer-events-none absolute inset-0 rounded-full bg-[#7FF0B8]"
          />
          {COUNTER_LABELS.map((label, idx) => {
            const active = counterIndex === idx;
            const darkText = idx === 3;
            return (
              <span
                key={label}
                className={`relative col-start-1 row-start-1 whitespace-nowrap text-center ${
                  darkText ? "text-[#1F2A26]" : "text-[#7FF0B8]"
                } ${
                  reduce
                    ? active
                      ? "opacity-100"
                      : "opacity-0"
                    : `transition-opacity ${effectiveFading ? "duration-500" : "duration-300"} ${
                        active ? "opacity-100" : "opacity-0"
                      }`
                }`}
              >
                {label}
              </span>
            );
          })}
        </div>
      </div>

      <div aria-hidden="true" className="grid flex-1 grid-rows-5 gap-2 py-3 lg:gap-2.5 lg:py-4">
        {SCHEDULE_ROWS.map((row) => {
          const isFilled = row.kind === "gap" && effectiveFilled >= row.gapIndex && !effectiveFading;

          return (
            <div key={row.time} className="flex min-h-[34px] items-center gap-2 lg:gap-3">
              <span className="w-[2.5rem] shrink-0 whitespace-nowrap text-[11px] leading-none text-white/65 tabular-nums sm:w-[2.75rem] sm:text-[12px] xl:w-[3rem] xl:text-[13px]">
                {row.time}
              </span>

              {row.kind === "booked" ? (
                <div className="flex h-full min-w-0 flex-1 items-center rounded-[0.75rem] bg-[#33433C] px-2.5 sm:px-3 xl:px-3.5">
                  <span className="whitespace-nowrap text-[11.5px] leading-none text-white sm:text-[12.5px] xl:text-[14px]">
                    {row.label}
                  </span>
                </div>
              ) : (
                <div className="relative h-full min-w-0 flex-1 overflow-hidden rounded-[0.75rem]">
                  <div className="absolute inset-0 flex items-center rounded-[0.75rem] border border-dashed border-[#7FF0B8] px-2.5 sm:px-3 xl:px-3.5">
                    <span
                      className={`whitespace-nowrap text-[11.5px] leading-none text-white sm:text-[12.5px] xl:text-[14px] ${
                        reduce
                          ? isFilled
                            ? "opacity-0"
                            : "opacity-100"
                          : `transition-opacity ${effectiveFading ? "duration-500" : "duration-250"} ${
                              isFilled ? "opacity-0" : "opacity-100"
                            }`
                      }`}
                    >
                      {row.emptyLabel}
                    </span>
                  </div>

                  <motion.div
                    initial={false}
                    animate={{ opacity: isFilled ? 1 : 0 }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : {
                            duration: effectiveFading ? 0.55 : 0.4,
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                    className="absolute inset-0 flex items-center gap-1.5 rounded-[0.75rem] bg-[#7FF0B8] px-2.5 text-[#1F2A26] sm:px-3 xl:gap-2 xl:px-3.5"
                  >
                    <Check
                      aria-hidden="true"
                      className="size-3 shrink-0 text-[#1F2A26] sm:size-3.5"
                      strokeWidth={2.5}
                    />
                    <span className="whitespace-nowrap text-[11.5px] font-medium leading-none text-[#1F2A26] sm:text-[12.5px] xl:text-[14px]">
                      {row.filledLabel}
                    </span>
                  </motion.div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-[11px] leading-none text-white/60 sm:text-[12px]">Example day</p>
    </div>
  );
}
