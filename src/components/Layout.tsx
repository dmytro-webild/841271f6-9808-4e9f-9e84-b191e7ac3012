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
              name: "About",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Impact",
              href: "#metrics-tray-counters"
            },
            {
              name: "Testimonials",
              href: "#customers"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Contact Us",
            href: "#contact-dark-form-card"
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
                  href: "#home"
                },
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Impact & Metrics",
                  href: "#metrics-tray-counters"
                }
              ]
            },
            {
              title: "Practice Support",
              links: [
                {
                  text: "Client Testimonials",
                  href: "#customers"
                },
                {
                  text: "FAQs",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Consultation",
                  href: "#contact-dark-form-card"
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
                  href: "#contact-dark-form-card"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                },
                {
                  text: "HIPAA Compliance",
                  href: "#"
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
