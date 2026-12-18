import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="white" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="Healthcare Business Ops"
          navItems={[
            {
              name: "Services",
              href: "/#services"
            },
            {
              name: "How It Works",
              href: "/#how-it-works"
            },
            {
              name: "Our Team",
              href: "/#our-team"
            },
            {
              name: "Pricing",
              href: "/#pricing"
            },
            {
              name: "FAQ",
              href: "/#faq"
            }
          ]}
          cta={{
            text: "Book a Free Call",
            href: "/#contact-dark-form-card"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="white" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="Healthcare Business Ops"
          wordmark="Healthcare Business Ops"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "/"
                },
                {
                  text: "Services",
                  href: "/#services"
                },
                {
                  text: "How It Works",
                  href: "/#how-it-works"
                },
                {
                  text: "Our Team",
                  href: "/#our-team"
                },
                {
                  text: "Pricing",
                  href: "/#pricing"
                },
                {
                  text: "FAQ",
                  href: "/#faq"
                },
                {
                  text: "Careers",
                  href: "/careers"
                }
              ]
            },
            {
              title: "Specialties",
              links: [
                {
                  text: "Behavioral Health",
                  href: "/#services"
                },
                {
                  text: "Remote Front Desk",
                  href: "/#services"
                },
                {
                  text: "Intake & Verification",
                  href: "/#services"
                },
                {
                  text: "Free Consultation",
                  href: "/#contact-dark-form-card"
                }
              ]
            },
            {
              title: "Careers",
              links: [
                {
                  text: "Open Positions",
                  href: "/careers#open-positions"
                },
                {
                  text: "Why Join Us",
                  href: "/careers#why-join"
                },
                {
                  text: "Apply Now",
                  href: "/careers#apply"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "hello@healthcarebusinessops.com",
                  href: "mailto:hello@healthcarebusinessops.com"
                },
                {
                  text: "LinkedIn",
                  href: "#"
                },
                {
                  text: "Get in Touch",
                  href: "/#contact-dark-form-card"
                }
              ]
            }
          ]}
          copyright="© 2026 Healthcare Business Ops. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
