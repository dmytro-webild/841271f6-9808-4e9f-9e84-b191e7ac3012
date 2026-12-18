import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import OurTeamSection from "@/components/sections/team/OurTeamSection";
import MetricsTrayCounters from "@/components/sections/metrics/MetricsTrayCounters";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";

export default function HomePage() {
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
          imageAlt="Customer service cute blonde girl office shirt with headset and computer typing on laptop"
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
              imageAlt: "3D Render of a modern home office"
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
              imageAlt: "Woman taking notes from her friends doctor"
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
          title="Meet the team behind your front desk"
          description1="Healthcare Business Ops is led by Fatima Ahsan. She has spent nine years in remote healthcare administration for US practices, and has run the front office of a 10-clinician counseling practice herself: scheduling, calls, billing and every insurance question that came up."
          description2="Fatima learns how your practice works, then trains the coordinators who cover your desk each day. You always know who is on your account, and you can always reach Fatima."
          points={[
            {
              icon: "shieldCheck",
              title: "HIPAA-trained",
              description: "Every team member completes HIPAA training before working with client information. We sign a Business Associate Agreement (BAA) with your practice first."
            },
            {
              icon: "heart",
              title: "Trained for behavioral health",
              description: "We speak calmly with people who may be asking for help for the first time, and we know an intake from a medication check."
            },
            {
              icon: "userCheck",
              title: "Led by one person",
              description: "Fatima sets up your account, checks the work and answers for it."
            }
          ]}
        />
      </div>

      <div id="metrics-tray-counters" data-webild-section="MetricsTrayCounters" data-webild-section-id="MetricsTrayCounters-1" data-section="metrics-tray-counters">
        <MetricsTrayCounters
          tag={{
            text: "Specialized Impact",
            icon: "TrendingUp"
          }}
          title="Measurable Results for Behavioral Health Practices"
          description="Proven administrative efficiency gains for growing therapy, counseling, and psychiatry practices."
          items={[
            {
              value: "35%",
              label: "Operational Efficiency Gain"
            },
            {
              value: "25+ hrs",
              label: "Weekly Admin Time Saved Per Provider"
            },
            {
              value: "99.4%",
              label: "Intake & Billing Accuracy Rate"
            },
            {
              value: "100%",
              label: "Behavioral Health Practice Focus"
            }
          ]}
          ariaLabel="Key performance metrics and practice results"
        />
      </div>

      <div id="how-it-works" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="how-it-works">
        <TestimonialSpotlightCarousel
          tag="Client Success"
          title="Trusted by Behavioral Health Practice Owners"
          items={[
            {
              company: "Apex Behavioral Health Center",
              quote: "Healthcare Business Ops transformed our intake and authorization process. Our clinicians reclaimed over 25 hours weekly and eliminated billing backlogs completely.",
              name: "Dr. Marcus Vance",
              role: "Clinical Director",
              imageSrc: "https://img.b2bpic.net/free-photo/doctor-appointment_268835-939.jpg",
              imageAlt: "Doctor appointment",
              stats: [
                {
                  label: "Admin time saved",
                  value: "28 hrs weekly"
                },
                {
                  label: "Intake efficiency",
                  value: "+40%"
                }
              ]
            },
            {
              company: "Serenity Therapy & Counseling",
              quote: "Managing client intake and recurring session rotas used to strain our administrative team. HBO brought total operational clarity and structure to our practice.",
              name: "Dr. Elena Russo",
              role: "Practice Owner & Psychologist",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-doing-speech-therapy-with-kids_23-2149110276.jpg",
              imageAlt: "Young woman doing speech therapy with kids",
              stats: [
                {
                  label: "Billing backlog",
                  value: "Zero"
                },
                {
                  label: "Client satisfaction",
                  value: "99%"
                }
              ]
            },
            {
              company: "Summit Psychiatric Group",
              quote: "In a busy psychiatric practice, operational execution is everything. Their team manages client onboarding, insurance verification, and EHR administration seamlessly.",
              name: "Dr. Chloe Bennett",
              role: "Medical Director & Lead Psychiatrist",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-working-office-using-printer_23-2149456957.jpg",
              imageAlt: "Woman working in the office and using printer",
              stats: [
                {
                  label: "Onboarding speed",
                  value: "+50%"
                },
                {
                  label: "Operational gain",
                  value: "35%"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq">
        <FaqTrayAccordion
          tag="Support & FAQs"
          title="Frequently asked"
          highlight="questions"
          items={[
            {
              title: "What practices do you work with?",
              description: "We work exclusively with Behavioral Health practices (psychiatry, therapy, counseling, and mental health centers)."
            },
            {
              title: "How do you support Behavioral Health practices?",
              description: "We handle patient intake workflows, insurance authorization tracking, recurring session scheduling, therapist schedule rotas, and specialized therapy billing verification."
            },
            {
              title: "How quickly can your team integrate with our EHR system?",
              description: "Our team is experienced with all major behavioral health EHR platforms (SimplePractice, TherapyNotes, Kareo, EHR Your Way, etc.) and can be fully operational within 3 to 5 business days."
            },
            {
              title: "Do you handle prior authorizations and insurance verification?",
              description: "Yes! We verify eligibility and benefits before the initial appointment and manage ongoing prior authorization renewals to ensure uninterrupted client care."
            },
            {
              title: "Are your operational workflows HIPAA compliant?",
              description: "Absolutely. All administrative workflows, patient management procedures, and communications strictly adhere to HIPAA security and privacy regulations."
            }
          ]}
          help={{
            label: "Direct Support",
            title: "Have specific questions about your practice?",
            description: "Speak directly with our specialized practice operations team today.",
            cta: {
              text: "Contact Us",
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/hotel-reception-unfocused_1203-1246.jpg",
            imageAlt: "Hotel reception unfocused"
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="Ready to Scale Your Behavioral Health Practice?"
          formTitle="Schedule Your Practice Consultation"
          fields={{
            name: "Full Name",
            email: "Email Address",
            company: "Practice Name & Specialty",
            message: "Operational Needs"
          }}
          placeholders={{
            name: "Dr. Sarah Jenkins",
            email: "hello@healthcarebusinessops.com",
            company: "Behavioral Health Practice",
            message: "Tell us about your practice type and current administrative bottlenecks"
          }}
          submitText="Schedule Consultation"
          sendingText="Sending Request..."
          successText="Thank you. Our practice operations team will reach out shortly."
          errorText="Something went wrong. Please try again."
          imageSrc="https://img.b2bpic.net/free-photo/wise-doctor-with-stethoscope_1098-140.jpg"
          imageAlt="Wise doctor with a stethoscope"
          ariaLabel="Contact Healthcare Business Ops"
        />
      </div>
    </>
  );
}
