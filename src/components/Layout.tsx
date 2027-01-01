import { Outlet } from "react-router-dom";
import LogoMark from "@/components/LogoMark";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="white" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="Healthcare Business Ops"
          logo={<LogoMark />}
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
            href: "https://calendly.com/healthcarebusinessops/45min"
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
          logo={<LogoMark />}
          tagline="Remote front desk, intake and practice support for behavioral health, ABA and speech therapy practices."
          wordmark="Healthcare Business Ops"
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Virtual Front Desk",
                  href: "/#services"
                },
                {
                  text: "Intake Coordination",
                  href: "/#services"
                },
                {
                  text: "Scheduling",
                  href: "/#services"
                },
                {
                  text: "Insurance Verification",
                  href: "/#services"
                },
                {
                  text: "Practice Management",
                  href: "/#services"
                }
              ]
            },
            {
              title: "Company",
              links: [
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
                },
                {
                  text: "Privacy Policy",
                  href: "/privacy-policy"
                },
                {
                  text: "Terms of Service",
                  href: "/terms-of-service"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "fatimahcbops@gmail.com",
                  href: "mailto:fatimahcbops@gmail.com"
                }
              ],
              socials: [
                {
                  name: "facebook",
                  label: "Facebook",
                  href: "https://www.facebook.com/healthcarebusinessops"
                },
                {
                  name: "instagram",
                  label: "Instagram",
                  href: "https://www.instagram.com/hcbops"
                }
              ]
            }
          ]}
          copyright="© 2027 Healthcare Business Ops. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
