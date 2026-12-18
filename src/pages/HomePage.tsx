import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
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
          imageSrc="https://img.b2bpic.net/free-photo/office-arrangement-with-partitions_52683-99758.jpg"
          imageAlt="Healthcare Business Ops practice management workspace"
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
          title="Healthcare Business Ops delivers specialized administrative management exclusively for Behavioral Health practices."
          items={[
            {
              icon: "brain",
              title: "Therapy & Counseling Practices",
              description: "Dedicated client intake, recurring session scheduling, authorization tracking, and specialized therapy billing management."
            },
            {
              icon: "activity",
              title: "Psychiatric & Medical Care",
              description: "Streamlined prescription workflows, provider schedule rotas, custom intake procedures, and EHR documentation compliance."
            },
            {
              icon: "flame",
              title: "Mental Health Centers",
              description: "Prior authorization tracking, insurance verification, client retention systems, and revenue cycle administration."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Our Specialized Practice Focus"
          title="Administrative Ops Built for Behavioral Health"
          description="Tailored operational solutions exclusively for Behavioral Health practices."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/contemporary-room-workplace-office-supplies-concept_53876-16311.jpg"
          items={[
            {
              tag: "Focus Area 1",
              title: "Therapy & Counseling Clinics",
              description: "End-to-end administration for private therapy practices, counseling centers, and group mental health practices.",
              tags: [
                "Patient Intake",
                "Prior Authorizations",
                "EHR Workflow",
                "Session Billing"
              ]
            },
            {
              title: "Provider Time Saved",
              description: "Average weekly administrative time saved per clinician.",
              value: "25+ hrs",
              valueLabel: "weekly provider admin time saved"
            },
            {
              tag: "Focus Area 2",
              title: "Psychiatry & Medical Management",
              description: "Managing medication management rotas, patient intake histories, and ongoing psychiatric care plans.",
              imageSrc: "https://img.b2bpic.net/free-photo/african-american-doctor-using-touchpad-while-talking-senior-woman-nursing-home_637285-11318.jpg",
              imageAlt: "Healthcare practitioner working with patient in office"
            },
            {
              title: "Practice Ops Oversight",
              description: "Rigorous daily management of clinic workflows and regulatory compliance.",
              rows: [
                {
                  label: "Patient Intake & Onboarding",
                  value: "Optimized"
                },
                {
                  label: "Insurance & Cash Billing",
                  value: "Verified"
                },
                {
                  label: "HIPAA & Protocol Audit",
                  value: "Active"
                }
              ]
            },
            {
              tag: "Focus Area 3",
              title: "Intake & Authorization Management",
              description: "Streamlined client onboarding, benefit verification, prior authorization processing, and check-in workflows.",
              imageSrc: "https://img.b2bpic.net/free-photo/doctor-massages-man-hospital_1157-38788.jpg",
              imageAlt: "Healthcare professional managing client records"
            },
            {
              title: "Dedicated Practice Focus",
              description: "We work exclusively with Behavioral Health practices.",
              value: "100%",
              valueLabel: "behavioral health focus"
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
              imageSrc: "https://img.b2bpic.net/free-photo/lifestyle-tattooed-people_23-2149667403.jpg",
              imageAlt: "Lifestyle of tattooed people",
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
              imageSrc: "https://img.b2bpic.net/free-photo/cinematic-portrait-woman-working-healthcare-system-having-care-job_23-2151237579.jpg",
              imageAlt: "Cinematic portrait of woman working in the healthcare system having a care job",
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
              imageSrc: "https://img.b2bpic.net/free-photo/smiley-female-doctor-posing-suit-stethoscope_23-2149014356.jpg",
              imageAlt: "Smiley female doctor posing in suit and stethoscope",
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
            imageSrc: "https://img.b2bpic.net/free-photo/positive-friendly-business-company-executive-manager-sitting-inside-agency-space-caucasian-young-adult-woman-sitting-office-workspace-while-smiling-heartily-camera_482257-40707.jpg",
            imageAlt: "Healthcare Business Ops practice consultant"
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
          imageSrc="https://img.b2bpic.net/free-photo/ambitious-women-executives-collaborating-diverse-work-environment_482257-114092.jpg"
          imageAlt="Healthcare Business Ops consultants collaborating"
          ariaLabel="Contact Healthcare Business Ops"
        />
      </div>
    </>
  );
}
