import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import HeroScheduleCard from "@/components/sections/hero/HeroScheduleCard";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import WhoWeSupportSection from "@/components/sections/who-we-support/WhoWeSupportSection";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import OurTeamSection from "@/components/sections/team/OurTeamSection";
import ClientStoriesSection from "@/components/sections/testimonial/ClientStoriesSection";
import MetricsTrayCounters from "@/components/sections/metrics/MetricsTrayCounters";
import WorkflowFourSteps from "@/components/sections/howitworks/WorkflowFourSteps";
import PricingPlansSection from "@/components/sections/pricing/PricingPlansSection";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace(/^#/, "");
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <>
      <ScrollToneBackdrop />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Therapy • Psychiatry • ABA • Speech Therapy"
          title="The remote front desk and intake team for behavioral health practices."
          description="We answer your calls, book your intakes, verify insurance and keep your EHR up to date, so your hours go to clients. You get a dedicated coordinator and a HIPAA-trained team of specialists."
          primaryButton={{
            text: "Book a Free Call",
            href: "https://calendly.com/healthcarebusinessops/45min"
          }}
          secondaryButton={{
            text: "See Plans and Pricing",
            href: "#pricing"
          }}
          media={<HeroScheduleCard />}
          introDelay={1.2}
          cards={[
            {
              title: "No-shows rebooked",
              description: "We contact clients who miss a session and fill the gaps from your waitlist"
            },
            {
              title: "New inquiries called back",
              description: "Before they give up and book with someone else"
            },
            {
              title: "Your own coordinator",
              description: "One dedicated person who learns how your practice runs, with a trained backup"
            },
            {
              title: "From $700 a month",
              description: "40 hours of support, with no salary, benefits or hiring"
            }
          ]}
          trustLine={
            <>
              HIPAA-trained team
              <span className="mx-2" aria-hidden="true">•</span>
              BAA signed before we start
              <span className="mx-2" aria-hidden="true">•</span>
              Over 9 years in healthcare administration
            </>
          }
        />
      </div>

      <div id="who-we-support" data-webild-section="WhoWeSupportSection" data-webild-section-id="WhoWeSupportSection-1" data-section="who-we-support">
        <WhoWeSupportSection
          className="bg-transparent"
          tag="Who We Support"
          title="Practices we work with"
          items={[
            {
              title: "Therapy and Counseling",
              description: "For therapists, counselors and psychologists. We call new inquiries back, book recurring sessions and check benefits."
            },
            {
              title: "Psychiatry",
              description: "For psychiatrists and psychiatric nurse practitioners. We handle intakes, follow-up visits, prior authorizations and patient messages."
            },
            {
              title: "ABA Clinics and BCBAs",
              description: "For ABA clinics and behavior analysts. We answer parent inquiries, collect intake packets, check benefits and follow up on authorizations."
            },
            {
              title: "Speech Therapy",
              description: "For speech-language pathologists (SLPs). We book evaluations and weekly sessions, track referrals and verify insurance."
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="A trained front desk team, without the hiring, training and payroll."
          items={[
            {
              icon: "badge-check",
              title: "Ready to work",
              description: "Your coordinator is already HIPAA-trained. We learn your EHR, scripts and scheduling rules, so you don't have to train anyone from zero."
            },
            {
              icon: "users",
              title: "Covered when someone is away",
              description: "Sick days and holidays don't leave your phone ringing. A trained backup steps in for your coordinator."
            },
            {
              icon: "tag",
              title: "One monthly price",
              description: "No salary, benefits or extra desk to pay for. Plans start at $700 a month and run month to month."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="What We Do"
          title="Your whole front office, handled remotely"
          description="Fill one role or hand over the full desk. We cover the jobs therapy, psychiatry, ABA and speech therapy practices usually hire for."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/contemporary-room-workplace-office-supplies-concept_53876-16311.jpg"
          items={[
            {
              title: "Intake Coordinator",
              description: "We call new inquiries back, answer their first questions, match them with the right clinician and book the intake.",
              tags: [
                "New Client Inquiries",
                "Clinician Matching",
                "Intake Paperwork",
                "Client Portal"
              ]
            },
            {
              title: "Virtual Front Desk",
              description: "Calls, voicemail and email answered in your practice's name, during your office hours.",
              rows: [
                {
                  label: "Monday to Friday",
                  value: "Covered"
                },
                {
                  label: "Weekends",
                  value: "On request"
                }
              ]
            },
            {
              title: "Scheduling and Client Care Coordination",
              description: "Recurring sessions, reschedules, reminders and waitlists, plus follow-up with clients who cancel or go quiet.",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-render-modern-home-office_1048-17753.jpg",
              imageAlt: "Quiet remote home office desk for scheduling and client care coordination"
            },
            {
              title: "Insurance Verification and Billing Support",
              description: "Checked before the session and followed up after it.",
              rows: [
                {
                  label: "Eligibility and benefits",
                  value: "Verified"
                },
                {
                  label: "Copays and balances",
                  value: "Entered"
                },
                {
                  label: "Prior auths and claims",
                  value: "Followed up"
                }
              ]
            },
            {
              title: "Practice Management and Workflow Setup",
              description: "EHR setup and cleanup, intake automations, referral tracking and weekly reports that show what is booked, pending and paid.",
              imageSrc: "https://img.b2bpic.net/free-photo/potted-plant-near-coffee-laptop_23-2147777786.jpg",
              imageAlt: "tidy desk with laptop and planner"
            },
            {
              title: "Systems We Already Know",
              description: "If yours isn't listed, we learn it during setup.",
              tags: [
                "SimplePractice",
                "TherapyNotes",
                "Practice Better",
                "Healthie",
                "Office Ally",
                "Charm EHR",
                "Headway",
                "Availity"
              ]
            }
          ]}
        />
      </div>

      <div id="our-team" data-webild-section="OurTeamSection" data-webild-section-id="OurTeamSection-1" data-section="our-team">
        <OurTeamSection
          className="bg-transparent"
          tag="Our Team"
          title="A trained team of healthcare specialists"
          description1="Fatima Ahsan is the owner of Healthcare Business Ops. She has over nine years of experience in healthcare administration, working with behavioral health, pediatric and telehealth practices."
          description2="She has built a trained team of specialists who handle the daily work, from front desk and intake to scheduling, insurance verification and billing support. Each practice has a dedicated coordinator it can reach directly."
          points={[
            {
              icon: "shieldCheck",
              title: "HIPAA-trained",
              description: "Every team member completes HIPAA training before working with client information, and we sign a BAA with your practice first."
            },
            {
              icon: "heart",
              title: "Medical and healthcare backgrounds",
              description: "Most of our team come from medical and healthcare roles, so insurance terms, EHRs and sensitive calls are familiar from day one."
            },
            {
              icon: "userCheck",
              title: "A specialist for each job",
              description: "Front desk, intake, scheduling and billing support are handled by people trained for that work."
            }
          ]}
        />
      </div>

      <div id="testimonials" className="scroll-mt-[90px]" data-webild-section="ClientStoriesSection" data-webild-section-id="ClientStoriesSection-1" data-section="testimonials">
        <ClientStoriesSection
          className="bg-transparent"
          tag="Client Stories"
          title="What clients say"
          featured={{
            videoSrc: "https://drive.google.com/file/d/1q0vVjt9bhdJzRVV6fc9axQXaoWgMwuBf/preview",
            name: "Leah Gillam, LCSW",
            line: "Selah Counseling Center",
            caption: "Watch Leah talk about working with us."
          }}
          items={[
            {
              videoSrc: "https://drive.google.com/file/d/1eRdy2Y4d-OYV5myjLJVfnpl6P4LNG7RH/preview",
              quote: "“They are very dedicated. They are honest. They work hard to accomplish tasks.”",
              name: "Dr. Sharon Saline",
              line: "Clinical psychologist"
            },
            {
              videoSrc: "https://drive.google.com/file/d/1QGGW3CE1FVq0XNXpUi2W_spf3T32mH3p/preview",
              quote: "“She's very proactive and has a very good attention to detail.”",
              name: "Angela Stanford",
              line: "Registered dietitian, Vital Nutrition and Wellness"
            },
            {
              videoSrc: "https://drive.google.com/file/d/1SXBlR2lp8_RUr-y1OKDRdLKxhfJwor3n/preview",
              quote: "“I warmly and highly recommend Fatima. Trust her. She is absolutely amazing.”",
              name: "Dr. Ilona Berkoben",
              line: "Functional medicine practitioner"
            }
          ]}
        />
      </div>

      <div id="what-you-can-count-on" data-webild-section="MetricsTrayCounters" data-webild-section-id="MetricsTrayCounters-1" data-section="what-you-can-count-on">
        <MetricsTrayCounters
          title="What you can count on"
          description="The same standards on every account, from a solo clinician to a multi-provider clinic."
          items={[
            {
              value: "Daily report",
              label: "Calls, bookings and open items, sent at the end of each day"
            },
            {
              value: "Trained backup",
              label: "Someone who knows your desk steps in when your coordinator is away"
            },
            {
              value: "Weekend coverage",
              label: "Saturday and Sunday hours can be arranged when you need them"
            },
            {
              value: "Month to month",
              label: "Plans run month to month, with scope and price in writing"
            }
          ]}
          ariaLabel="What you can count on"
        />
      </div>

      <div id="how-it-works" data-webild-section="WorkflowFourSteps" data-webild-section-id="WorkflowFourSteps-1" data-section="how-it-works">
        <WorkflowFourSteps
          tag="How It Works"
          title="Four steps to a covered front desk"
          steps={[
            {
              number: "1",
              title: "Free call",
              description: "Tell us what is piling up. We’ll tell you what we would take over and what it would cost."
            },
            {
              number: "2",
              title: "Agreement and BAA",
              description: "Scope, hours and price in writing, signed before we open a single record."
            },
            {
              number: "3",
              title: "Setup",
              description: "We learn your EHR, phone system, scripts and scheduling rules, and write them down step by step."
            },
            {
              number: "4",
              title: "We take the desk",
              description: "Your coordinator starts, and you get a report at the end of each day."
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingPlansSection" data-webild-section-id="PricingPlansSection-1" data-section="pricing">
        <PricingPlansSection
          tag="Pricing"
          title="Simple monthly plans"
          description="Choose the hours you need. Every plan includes a trained coordinator, a backup, daily reports and a signed BAA."
          plans={[
            {
              name: "Front Desk Starter",
              price: "$700 a month",
              hours: "40 a month",
              bestFor: "Solo clinicians and small practices",
              includes: [
                "Calls, voicemail and email",
                "Scheduling and reminders",
                "Intake paperwork"
              ],
              buttonText: "Book a Free Call",
              buttonHref: "https://calendly.com/healthcarebusinessops/45min"
            },
            {
              name: "Front Desk + Intake",
              isRecommended: true,
              price: "$1,280 a month",
              hours: "80 a month (part time)",
              bestFor: "Growing group practices",
              includes: [
                "Everything in Starter",
                "New inquiry follow-up",
                "Insurance verification",
                "Waitlist management"
              ],
              buttonText: "Book a Free Call",
              buttonHref: "https://calendly.com/healthcarebusinessops/45min"
            },
            {
              name: "Full Practice Support",
              price: "$2,240 a month",
              hours: "160 a month (full time)",
              bestFor: "Multi-clinician practices and ABA clinics",
              includes: [
                "Everything in Front Desk + Intake",
                "Billing support",
                "Prior authorizations",
                "Referral tracking",
                "Weekly owner reports"
              ],
              buttonText: "Book a Free Call",
              buttonHref: "https://calendly.com/healthcarebusinessops/45min"
            }
          ]}
          footerNote="Plans run month to month. EHR setup, workflow automation and website projects are quoted separately."
        />
      </div>

      <div id="faq" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq">
        <FaqTrayAccordion
          tag="Support & FAQs"
          title="Frequently asked"
          highlight="questions"
          items={[
            {
              title: "What types of practices do you work with?",
              description: "We specialize in behavioral health: therapists, counselors, psychologists, psychiatrists and psychiatric nurse practitioners. We also work with ABA clinics, BCBAs and speech-language pathologists (SLPs). That includes solo and group practices, in person or telehealth."
            },
            {
              title: "What can your team take off my plate?",
              description: "Inbound calls, new client inquiries, intake paperwork, scheduling, reminders, insurance verification, billing follow-up and day-to-day admin. You choose the tasks and we put them in writing."
            },
            {
              title: "Do you cover weekends?",
              description: "Yes, weekend coverage can be arranged. Tell us the hours you need on your free call and we'll include them in your written agreement."
            },
            {
              title: "Is this the same as hiring a virtual assistant?",
              description: "It covers the same work as a virtual assistant, administrative assistant or remote receptionist. You also get a team that trains and checks your coordinator, and a backup when that person is away."
            },
            {
              title: "Which EHRs do you work in?",
              description: "SimplePractice, TherapyNotes, Practice Better, Healthie, Office Ally and Charm EHR. If you use another system, we learn it during setup."
            },
            {
              title: "Is your team HIPAA trained?",
              description: "Yes. Every team member completes HIPAA training before working with client information, and we sign a BAA with your practice before we access any records."
            },
            {
              title: "Who will I work with?",
              description: "A dedicated coordinator handles your desk each day, supported by our team of specialists. If your coordinator is away, a trained backup steps in."
            },
            {
              title: "What happens if a caller is in crisis?",
              description: "We are not clinicians. Before we start, we get your practice's written crisis protocol, and our team follows it on every call."
            }
          ]}
          help={{
            label: "Free Call",
            title: "Not sure what you need yet?",
            description: "Tell us how your front desk runs today and we'll suggest where to start.",
            cta: {
              text: "Book a Free Call",
              href: "https://calendly.com/healthcarebusinessops/45min"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/women-work-office-using-printer_23-2149457019.jpg",
            imageAlt: "calm modern therapy office reception"
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="Stop answering the phone between sessions."
          description="Pick a time for a free 20-minute strategy call. We'll look at your no-shows, the past clients who stopped booking and the inquiries that never became intakes."
          cta={{
            text: "Book a Free Call",
            href: "https://calendly.com/healthcarebusinessops/45min"
          }}
          formTitle="Tell us about your practice"
          fields={{
            name: "Full Name",
            email: "Email Address",
            company: "Practice Name",
            message: "How can we help?"
          }}
          placeholders={{
            name: "Your name",
            email: "you@yourpractice.com",
            company: "Practice name and number of clinicians",
            message: "What do you need help with? Calls, intake, scheduling, insurance? Please leave out any client information."
          }}
          submitText="Send and Pick a Time"
          sendingText="Sending..."
          successText="Thank you. Now pick a time for your call."
          openCalendarText="Open the Calendar"
          calendlyUrl="https://calendly.com/healthcarebusinessops/45min"
          errorText="Something went wrong. Please try again."
          imageSrc="https://img.b2bpic.net/free-photo/elegant-plants-decoration-vase_23-2149334645.jpg"
          imageAlt="Elegant plants decoration vase"
          ariaLabel="Contact Healthcare Business Ops"
        />
      </div>
    </>
  );
}
