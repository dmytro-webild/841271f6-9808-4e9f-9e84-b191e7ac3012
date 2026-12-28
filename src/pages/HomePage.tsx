import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import OurTeamSection from "@/components/sections/team/OurTeamSection";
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
          tag="Therapy • Counseling • Psychiatry"
          title="The remote front desk and intake team for behavioral health practices."
          description="We answer your calls, book your intakes, verify insurance and keep your EHR up to date, so your hours go to clients. You get one account lead and a HIPAA-trained team behind her."
          primaryButton={{
            text: "Book a Free Call",
            href: "#contact-dark-form-card"
          }}
          secondaryButton={{
            text: "See Plans and Pricing",
            href: "#pricing"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/customer-service-cute-blonde-girl-office-shirt-with-headset-computer-typing-laptop_140725-163826.jpg"
          imageAlt="Front desk coordinator wearing a headset at a laptop"
          introDelay={1.2}
          kpis={[
            {
              label: "Founder’s experience:",
              value: "9 years in healthcare administration"
            },
            {
              label: "Practice focus:",
              value: "1 specialty, behavioral health"
            },
            {
              label: "Your point of contact:",
              value: "1 account lead"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="A new client calls while you’re in session. If nobody picks up, they call the next therapist on their list. We’re the team that answers."
          items={[
            {
              icon: "phone-call",
              title: "Front Desk and Phones",
              description: "Calls, voicemail and email answered in your practice’s name, during your office hours."
            },
            {
              icon: "calendar-check",
              title: "Intake and Scheduling",
              description: "New inquiries called back, matched with the right clinician and booked, with paperwork done before the first session."
            },
            {
              icon: "file-text",
              title: "Insurance and Billing Support",
              description: "Benefits and eligibility checked, copays entered, and prior authorizations and claims followed up."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="What We Do"
          title="Your whole front office, handled remotely"
          description="Fill one role or hand over the full desk. We cover the jobs a therapy or psychiatry practice usually hires for."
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
              description: "Inbound calls, voicemail and email covered during your Eastern or Central office hours.",
              value: "Mon–Fri",
              valueLabel: "Inbound calls, voicemail and email covered during your Eastern or Central office hours."
            },
            {
              title: "Scheduling and Client Care Coordination",
              description: "Recurring sessions, reschedules, reminders and waitlists, plus follow-up with clients who cancel or go quiet.",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-render-modern-home-office_1048-17753.jpg",
              imageAlt: "Quiet remote home office desk for scheduling and client care coordination"
            },
            {
              title: "Insurance Verification and Billing Support",
              description: "The insurance work that has to happen around every session.",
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
              imageSrc: "https://img.b2bpic.net/free-photo/woman-taking-notes-from-her-friend-s-doctor_23-2148944851.jpg",
              imageAlt: "Coordinator taking notes during a practice workflow review"
            },
            {
              title: "Systems We Already Know",
              description: "SimplePractice, TherapyNotes, Practice Better, Healthie, Office Ally, Charm EHR, Headway and Availity.",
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
          title="A HIPAA-trained team, led by Fatima Ahsan"
          description1="Healthcare Business Ops is led by Fatima Ahsan, who has spent nine years supporting the front offices of US healthcare practices. Most of our coordinators come from medical and healthcare backgrounds and bring years of hands-on experience with patient calls, scheduling and insurance."
          description2="Each practice gets a named coordinator for the daily work and Fatima as its account lead, so you always know who to call."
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
              title: "Led by Fatima",
              description: "Fatima trains each coordinator on your workflows, checks the work and is your contact for anything bigger."
            }
          ]}
        />
      </div>

      <div id="what-you-can-count-on" data-webild-section="MetricsTrayCounters" data-webild-section-id="MetricsTrayCounters-1" data-section="what-you-can-count-on">
        <MetricsTrayCounters
          title="What you can count on"
          description="The same standards on every account, from a solo therapist to a group practice."
          items={[
            {
              value: "9 years",
              label: "Of US healthcare admin experience leading your account"
            },
            {
              value: "1 lead",
              label: "Who knows your practice by name"
            },
            {
              value: "Daily",
              label: "End-of-day report on calls, bookings and open items"
            },
            {
              value: "Backup",
              label: "A second trained person, so your desk stays covered"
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
          description="Choose the hours you need. Every plan includes a trained coordinator, an account lead, daily reports and a signed BAA."
          plans={[
            {
              name: "Front Desk Starter",
              price: "$700 a month",
              hours: "40 a month",
              bestFor: "Solo therapists and psychiatric NPs",
              includes: [
                "Calls, voicemail and email",
                "Scheduling and reminders",
                "Intake paperwork"
              ],
              buttonText: "Book a Free Call",
              buttonHref: "#contact-dark-form-card"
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
              buttonHref: "#contact-dark-form-card"
            },
            {
              name: "Full Practice Support",
              price: "$2,240 a month",
              hours: "160 a month (full time)",
              bestFor: "Busy multi-clinician practices",
              includes: [
                "Everything in Front Desk + Intake",
                "Billing support",
                "Prior authorizations",
                "Referral tracking",
                "Weekly owner reports"
              ],
              buttonText: "Book a Free Call",
              buttonHref: "#contact-dark-form-card"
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
              description: "We specialize in behavioral health: therapists, counselors, psychologists, psychiatrists and psychiatric nurse practitioners. That includes solo and group practices, in person or telehealth."
            },
            {
              title: "What can your team take off my plate?",
              description: "Inbound calls, new client inquiries, intake paperwork, scheduling, reminders, insurance verification, billing follow-up and day-to-day admin. You choose the tasks and we put them in writing."
            },
            {
              title: "Is this the same as hiring a virtual assistant?",
              description: "It covers the same work as a virtual assistant, administrative assistant or remote receptionist. You also get a lead who trains and checks your coordinator, and a backup when that person is away."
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
              description: "A named coordinator handles your desk each day. Fatima, your account lead, sets everything up, checks the work and is your contact for anything bigger."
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
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/hotel-reception-unfocused_1203-1246.jpg",
            imageAlt: "Calm behavioral health practice reception desk area"
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="Stop answering the phone between sessions."
          formTitle="Book a Free Call"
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
          submitText="Book My Free Call"
          sendingText="Sending Request..."
          successText="Thank you. Our practice operations team will reach out shortly."
          errorText="Something went wrong. Please try again."
          imageSrc="photo://calm therapy office with warm natural light, comfortable chairs, and plants"
          imageAlt="Calm therapy office with warm natural light and comfortable seating"
          ariaLabel="Contact Healthcare Business Ops"
        />
      </div>
    </>
  );
}
