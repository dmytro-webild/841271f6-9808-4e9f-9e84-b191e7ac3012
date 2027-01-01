import { useEffect } from "react";
import { Link } from "react-router-dom";
import MakroTitle from "@/components/kit/MakroTitle";
import Reveal from "@/components/kit/Reveal";

const BLOG_TITLE = "Blog | Healthcare Business Ops";
const BLOG_DESCRIPTION =
  "Short, practical articles on no-shows, intake, scheduling and insurance for therapy, psychiatry, ABA and speech therapy practices.";
const CALENDLY_URL = "https://calendly.com/healthcarebusinessops/45min";

export type BlogArticle = {
  title: string;
  summary: string;
  date: string;
  href: string;
};

const ARTICLES: BlogArticle[] = [];

function updateMetaTag(selector: string, content: string): () => void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) return () => {};
  const previous = el.getAttribute("content") ?? "";
  el.setAttribute("content", content);
  return () => {
    el.setAttribute("content", previous);
  };
}

function addRobotsNoIndex(): () => void {
  const existing = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (existing) {
    const previous = existing.getAttribute("content") ?? "";
    existing.setAttribute("content", "noindex");
    return () => {
      existing.setAttribute("content", previous);
    };
  }
  const meta = document.createElement("meta");
  meta.setAttribute("name", "robots");
  meta.setAttribute("content", "noindex");
  document.head.appendChild(meta);
  return () => {
    meta.remove();
  };
}

const isExternalHref = (href: string) => /^https?:\/\//i.test(href);

export default function BlogPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = BLOG_TITLE;

    const cleanups = [
      updateMetaTag('meta[property="og:title"]', BLOG_TITLE),
      updateMetaTag('meta[name="twitter:title"]', BLOG_TITLE),
      updateMetaTag('meta[name="description"]', BLOG_DESCRIPTION),
      updateMetaTag('meta[property="og:description"]', BLOG_DESCRIPTION),
      updateMetaTag('meta[name="twitter:description"]', BLOG_DESCRIPTION),
      addRobotsNoIndex(),
    ];

    window.scrollTo(0, 0);

    return () => {
      document.title = previousTitle;
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <div
      id="blog"
      data-section="blog"
      className="bg-background pb-[var(--section-space)] pt-[clamp(6.5rem,9vw,8.5rem)] text-foreground"
    >
      <section aria-label="Notes for practice owners" className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[42rem] flex-col items-center text-center">
          <MakroTitle
            tag="h1"
            text="Notes for practice owners"
            immediate
            className="text-[length:var(--text-h1)] leading-[1.15] tracking-[var(--heading-tracking)] text-foreground"
          />
          <Reveal
            as="p"
            variant="up"
            delay={0.1}
            className="mt-[clamp(1rem,2vw,1.5rem)] text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
          >
            {BLOG_DESCRIPTION}
          </Reveal>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4rem)]">
          {ARTICLES.length === 0 ? (
            <Reveal
              variant="up"
              delay={0.15}
              className="mx-auto flex max-w-[36rem] flex-col items-center rounded-[var(--radius-card)] bg-card p-[clamp(2rem,4vw,3rem)] text-center text-card-foreground shadow-xs ring-1 ring-border"
            >
              <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] tracking-[-0.02em] text-foreground">
                The first articles are on their way.
              </p>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary btn-lg mt-6"
              >
                Book a Free Call
              </a>
            </Reveal>
          ) : (
            <div className="grid grid-cols-1 gap-[var(--gap)] md:grid-cols-2 lg:grid-cols-3">
              {ARTICLES.map((article) => (
                <article
                  key={`${article.href}-${article.title}`}
                  className="flex h-full flex-col justify-between rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,2.5vw,2rem)] text-card-foreground shadow-xs ring-1 ring-border"
                >
                  <div>
                    <time className="text-[length:var(--text-label)] leading-[1.5] text-muted-foreground">
                      {article.date}
                    </time>
                    <h2 className="mt-3 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] text-foreground">
                      {article.title}
                    </h2>
                    <p className="mt-3 text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                      {article.summary}
                    </p>
                  </div>
                  <div className="mt-6">
                    {isExternalHref(article.href) ? (
                      <a
                        href={article.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-link"
                      >
                        Read article
                      </a>
                    ) : (
                      <Link to={article.href} className="btn-link">
                        Read article
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
