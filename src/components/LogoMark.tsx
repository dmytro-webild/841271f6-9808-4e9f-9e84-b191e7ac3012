import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type LogoMarkProps = {
  variant?: "light" | "dark";
  className?: string;
};

export default function LogoMark({ variant = "light", className }: LogoMarkProps) {
  const isDark = variant === "dark";
  const primary = isDark ? "#FFFFFF" : "#1F2A26";
  const middle = isDark ? "#7FF0B8" : "#2F8F66";
  const circle = isDark ? "#1F2A26" : "#E7F0EC";

  return (
    <svg
      viewBox="34 22 132 160"
      aria-hidden="true"
      focusable="false"
      className={cn("h-[34px] w-auto shrink-0", className)}
    >
      <path d="M36 180V88A64 64 0 0 1 164 88V180H146V88A46 46 0 0 0 54 88V180Z" fill={primary} />
      <path d="M62 180V88A38 38 0 0 1 138 88V180Z" fill={middle} />
      <path d="M62 180V88C62 62 82 52 106 66V158Z" fill={primary} />
      <circle cx="94" cy="116" r="6" fill={circle} />
    </svg>
  );
}
