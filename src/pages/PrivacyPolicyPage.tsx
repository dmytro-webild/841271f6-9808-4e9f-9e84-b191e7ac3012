import { useEffect } from "react";

const PRIVACY_TITLE = "Privacy Policy | Healthcare Business Ops";
const PRIVACY_DESCRIPTION =
  "This policy explains what Healthcare Business Ops collects through this website, how we use it and the choices you have.";

function updateMetaTag(selector: string, content: string): () => void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) return () => {};
  const previous = el.getAttribute("content") ?? "";
  el.setAttribute("content", content);
  return () => {
    el.setAttribute("content", previous);
  };
}

export default function PrivacyPolicyPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = PRIVACY_TITLE;

    const cleanups = [
      updateMetaTag('meta[property="og:title"]', PRIVACY_TITLE),
      updateMetaTag('meta[name="twitter:title"]', PRIVACY_TITLE),
      updateMetaTag('meta[name="description"]', PRIVACY_DESCRIPTION),
      updateMetaTag('meta[property="og:description"]', PRIVACY_DESCRIPTION),
      updateMetaTag('meta[name="twitter:description"]', PRIVACY_DESCRIPTION),
    ];

    window.scrollTo(0, 0);

    return () => {
      document.title = previousTitle;
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <div
      id="privacy-policy"
      data-section="privacy-policy"
      className="bg-background text-foreground pb-[var(--section-space)] pt-[clamp(6.5rem,9vw,8.5rem)]"
    >
      <article className="mx-auto w-[var(--container)] max-w-[760px]">
        <header className="border-b border-border pb-8">
          <h1 className="text-[length:var(--text-h1)] leading-[1.15] tracking-[var(--heading-tracking)] text-foreground">
            Privacy Policy
          </h1>
          <p className="mt-3 text-[length:var(--text-label)] leading-[1.5] text-muted-foreground">
            Effective January 1, 2027
          </p>
          <p className="mt-6 text-[length:var(--text-body-lg)] leading-[1.65] text-foreground">
            This policy explains what Healthcare Business Ops LLC collects through this website, how we use it and the choices you have.
          </p>
        </header>

        <div className="mt-10 space-y-10">
          <section id="information-we-collect">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Information we collect
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              When you fill in our contact form, we collect your name, email address, practice name and message. When you book a call, our scheduling tool, Calendly, collects your name, email address and answers to our booking questions under its own privacy policy. If you start with our contact form, we pass your answers to Calendly so you don&apos;t have to type them twice. When you apply for a role, we collect your name, email address, phone number, resume or LinkedIn link and experience. Our website host may also record basic technical details, such as your browser, device, IP address and the pages you visit.
            </p>
          </section>

          <section id="how-we-use-it">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              How we use it
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              We use this information to reply to you, prepare a quote, review job applications, run and protect the website, and meet legal requirements. We do not sell your personal information.
            </p>
          </section>

          <section id="please-do-not-send-patient-information-here">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Please do not send patient information here
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              This website and its forms are not meant for protected health information (PHI). Please do not include client or patient details in any form or email to us.
            </p>
          </section>

          <section id="patient-information-and-hipaa">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Patient information and HIPAA
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              When we work for a healthcare practice, we may handle PHI on its behalf as a business associate. We do that only under a signed Business Associate Agreement (BAA) with the practice, and that agreement controls how PHI is used and protected. If you are a patient, please contact your healthcare provider about your records.
            </p>
          </section>

          <section id="who-we-share-it-with">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Who we share it with
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              We share information with companies that help us run the website, email and scheduling, and only as needed for that work. We may also share it when the law requires it or to protect our rights.
            </p>
          </section>

          <section id="videos-links-and-cookies">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Videos, links and cookies
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              Our client videos are played through Google services, which may set cookies or collect data under Google&apos;s own privacy policy. Our links to Facebook and Instagram lead to sites with their own policies. You can block cookies in your browser settings.
            </p>
          </section>

          <section id="where-information-is-handled">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Where information is handled
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              Our team works remotely, so your information may be handled in a different state or country from yours.
            </p>
          </section>

          <section id="how-long-we-keep-it-and-how-we-protect-it">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              How long we keep it and how we protect it
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              We keep information only as long as we need it for the reasons above or as the law requires. We use reasonable safeguards, but no website or email is completely secure.
            </p>
          </section>

          <section id="your-choices">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Your choices
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              You can ask to see, correct or delete the personal information you sent us by emailing us.
            </p>
          </section>

          <section id="children">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Children
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              This website is for businesses and job applicants. We do not knowingly collect information from children under 13.
            </p>
          </section>

          <section id="changes-and-contact">
            <h2 className="text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
              Changes and contact
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.7] text-muted-foreground">
              If we change this policy, we will post the new version here with a new date. Questions? Email{" "}
              <a
                href="mailto:fatimahcbops@gmail.com"
                className="btn-link text-[length:var(--text-body-lg)]"
              >
                fatimahcbops@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
