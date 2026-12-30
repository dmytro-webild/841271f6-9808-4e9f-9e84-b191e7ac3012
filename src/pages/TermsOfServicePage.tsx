import { useEffect } from "react";

const TERMS_TITLE = "Terms of Service | Healthcare Business Ops";
const TERMS_DESCRIPTION =
  "These terms apply to your use of this website. By using it, you agree to them.";

function updateMetaTag(selector: string, content: string): () => void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) return () => {};
  const previous = el.getAttribute("content") ?? "";
  el.setAttribute("content", content);
  return () => {
    el.setAttribute("content", previous);
  };
}

export default function TermsOfServicePage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = TERMS_TITLE;

    const cleanups = [
      updateMetaTag('meta[property="og:title"]', TERMS_TITLE),
      updateMetaTag('meta[name="twitter:title"]', TERMS_TITLE),
      updateMetaTag('meta[name="description"]', TERMS_DESCRIPTION),
      updateMetaTag('meta[property="og:description"]', TERMS_DESCRIPTION),
      updateMetaTag('meta[name="twitter:description"]', TERMS_DESCRIPTION),
    ];

    window.scrollTo(0, 0);

    return () => {
      document.title = previousTitle;
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <div
      id="terms-of-service"
      data-section="terms-of-service"
      className="bg-background text-foreground pb-[var(--section-space)] pt-[clamp(6.5rem,9vw,8.5rem)]"
    >
      <article className="mx-auto w-[var(--container)] max-w-[760px]">
        <header className="border-b border-border pb-8">
          <h1 className="text-[length:var(--text-h1)] leading-[1.15] tracking-[var(--heading-tracking)] text-foreground">
            Terms of Service
          </h1>
          <p className="mt-3 text-[length:var(--text-label)] leading-[1.5] text-muted-foreground">
            Effective January 1, 2027
          </p>
          <p className="mt-6 text-[length:var(--text-body-lg)] leading-[1.65] text-foreground">
            These terms apply to your use of this website, which is run by Healthcare Business Ops LLC. By using it, you agree to them.
          </p>
        </header>

        <div className="mt-10 space-y-10">
          <section id="our-services-and-your-agreement">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Our services and your agreement
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              This website describes remote front desk, intake and administrative support for healthcare practices. Our work for a practice starts only after both sides sign a written service agreement. If that agreement and these terms differ, the signed agreement applies.
            </p>
          </section>

          <section id="prices">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Prices
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              Prices on this website are for general information and may change. Your hours, price, payment terms and cancellation terms are set in your signed agreement.
            </p>
          </section>

          <section id="not-medical-legal-or-billing-advice">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Not medical, legal or billing advice
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              We provide administrative support. We are not clinicians and do not give medical or mental health advice. Nothing on this website is medical, legal or billing advice.
            </p>
          </section>

          <section id="emergencies">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Emergencies
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              Do not use this website for emergencies. If you or someone else is in danger, call 911 or your local emergency number.
            </p>
          </section>

          <section id="patient-information">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Patient information
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              Please do not send patient information through this website. We handle it only under a signed Business Associate Agreement with a practice.
            </p>
          </section>

          <section id="using-this-website">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Using this website
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              Use this website lawfully. Do not try to disrupt it, access it without permission or send false information through its forms.
            </p>
          </section>

          <section id="our-content">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Our content
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              The text, logo and design belong to Healthcare Business Ops or are used with permission. Please do not copy them for business use without asking us.
            </p>
          </section>

          <section id="client-stories">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Client stories
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              Client videos and quotes share each person&apos;s own experience. Your results may be different.
            </p>
          </section>

          <section id="links-to-other-websites">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Links to other websites
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              We are not responsible for the content or policies of other websites we link to.
            </p>
          </section>

          <section id="limits-on-our-responsibility">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Limits on our responsibility
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              This website is provided as is. We try to keep it correct and available but cannot promise it always will be. As far as the law allows, we are not responsible for losses caused by using this website. This does not change what we promise in a signed agreement.
            </p>
          </section>

          <section id="changes-and-contact">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Changes and contact
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              We may update these terms and will post the new date here. Questions? Email{" "}
              <a
                href="mailto:hello@healthcarebusinessops.com"
                className="btn-link text-[length:var(--text-body-lg)]"
              >
                hello@healthcarebusinessops.com
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
