declare module "*.css";
declare module "*.svg";
declare module "*.png";

interface CalendlyPopupOptions {
  url: string;
  prefill?: {
    name?: string;
    email?: string;
    customAnswers?: Record<string, string>;
  };
}

interface CalendlyWidget {
  initPopupWidget: (options: CalendlyPopupOptions) => void;
}

declare global {
  interface Window {
    __getVisualEditScript?: () => string
    __webildEditorInitialized?: boolean
    Calendly?: CalendlyWidget
  }
}

export {}
