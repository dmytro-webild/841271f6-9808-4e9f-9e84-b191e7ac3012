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
          tag="Behavioral Health • Functional Medicine • GLP-1 Clinics"
          title="Operations built for Behavioral, Functional & GLP-1 practices."
          description="Streamlining day-to-day administration exclusively for Behavioral Health practices, Functional Medicine clinics, and Weight Loss / GLP-1 hormonal clinics."
          primaryButton={{
            text: "Schedule Consultation",
            href: "#contact-dark-form-card"
          }}
          secondaryButton={{
            text: "Explore Practice Focus",
            href: "#services"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/office-arrangement-with-partitions_52683-99758.jpg"
          imageAlt="Healthcare Business Ops practice management workspace"
          introDelay={1.2}
          kpis={[
            {
              label: "Admin hours saved",
              value: "25+ hrs",
              delta: "Weekly",
              trend: [
                14,
                18,
                21,
                23,
                25,
                28
              ]
            },
            {
              label: "Specialties supported",
              value: "3 Areas",
              delta: "100% Focus"
            },
            {
              label: "Intake & Billing Accuracy",
              value: "99.4%",
              trend: [
                94,
                96,
                97,
                98,
                99,
                99.4
              ]
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="Healthcare Business Ops delivers specialized administrative management exclusively for Behavioral Health practices, Functional Medicine clinics, and Weight Loss/GLP-1 hormonal clinics."
          items={[
            {
              icon: "brain",
              title: "Behavioral Health Practices",
              description: "Dedicated patient intake, recurring session scheduling, authorization tracking, and specialized therapy billing management."
            },
            {
              icon: "activity",
              title: "Functional Medicine Clinics",
              description: "Streamlined multi-lab tracking, extended consultation rotas, custom intake workflows, and hybrid billing coordination."
            },
            {
              icon: "flame",
              title: "Weight Loss & GLP-1 Clinics",
              description: "Dosage tracking reminders, lab coordination, recurring prescription fulfillment workflows, and patient retention systems."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Our Specialized Practice Focus"
          title="Administrative Ops Built for Your Specialty"
          description="Tailored operational solutions for Behavioral Health, Functional Medicine, and GLP-1 hormonal clinics."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/contemporary-room-workplace-office-supplies-concept_53876-16311.jpg"
          items={[
            {
              tag: "Focus Area 1",
              title: "Behavioral Health Practices",
              description: "End-to-end administration for therapy centers, psychiatric practices, and counseling clinics.",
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
              title: "Functional Medicine Clinics",
              description: "Managing complex lab protocols, multi-phase intake histories, and ongoing integrative care plans.",
              imageSrc: "https://img.b2bpic.net/free-photo/african-american-doctor-using-touchpad-while-talking-senior-woman-nursing-home_637285-11318.jpg",
              imageAlt: "African American doctor using touchpad while talking to senior woman at nursing home"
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
              title: "Weight Loss & GLP-1 Hormonal Clinics",
              description: "Streamlined dosage scheduling, lab result tracking, recurring prescription coordination, and patient check-in workflows.",
              imageSrc: "https://img.b2bpic.net/free-photo/doctor-massages-man-hospital_1157-38788.jpg",
              imageAlt: "The doctor massages the man in the hospital"
            },
            {
              title: "Dedicated Practice Focus",
              description: "We work exclusively with Behavioral Health, Functional Medicine, and GLP-1 clinics.",
              value: "100%",
              valueLabel: "specialized clinic focus"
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
          title="Measurable Results for Specialized Clinics"
          description="Proven administrative efficiency gains for growing Behavioral Health, Functional Medicine, and GLP-1 clinics."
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
              value: "3 Specialty Focuses",
              label: "Behavioral, Functional & GLP-1 Clinics"
            }
          ]}
          ariaLabel="Key performance metrics and practice results"
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Client Success"
          title="Trusted by Specialized Practice Owners"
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
              company: "Oakridge Functional Medicine",
              quote: "Managing complex multi-lab results and custom membership protocols used to strain our team. HBO brought total operational clarity and structure to our clinic.",
              name: "Dr. Elena Russo",
              role: "Lead Functional Physician",
              imageSrc: "https://img.b2bpic.net/free-photo/cinematic-portrait-woman-working-healthcare-system-having-care-job_23-2151237579.jpg",
              imageAlt: "Cinematic portrait of woman working in the healthcare system having a care job",
              stats: [
                {
                  label: "Lab backlog",
                  value: "Zero"
                },
                {
                  label: "Patient satisfaction",
                  value: "99%"
                }
              ]
            },
            {
              company: "Vitality GLP-1 & Hormonal Health",
              quote: "In the fast-paced GLP-1 space, operational execution is everything. Their team manages patient onboarding, dosage tracking reminders, and admin seamlessly.",
              name: "Dr. Chloe Bennett",
              role: "Medical Director & Owner",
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

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Support & FAQs"
          title="Frequently asked"
          highlight="questions"
          items={[
            {
              title: "What medical practices do you work with?",
              description: "We work exclusively with three practice models: Behavioral Health practices (psychiatry, therapy, counseling), Functional Medicine clinics, and Weight Loss / GLP-1 hormonal clinics."
            },
            {
              title: "How do you support Behavioral Health practices?",
              description: "We handle patient intake workflows, insurance authorization tracking, recurring session scheduling, therapist schedule rotas, and specialized therapy billing verification."
            },
            {
              title: "What administrative solutions do you provide for GLP-1 and Hormonal clinics?",
              description: "We streamline patient onboarding, lab result tracking, dosage schedule reminders, recurring prescription fulfillment workflows, and membership billing administration."
            },
            {
              title: "Can you assist Functional Medicine clinics with complex lab tracking?",
              description: "Yes! We manage complex multi-lab coordination, extended patient consultation scheduling, custom intake forms, and hybrid cash/insurance billing models."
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
          title="Ready to Scale Your Behavioral Health, Functional Medicine, or GLP-1 Clinic?"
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
            company: "Behavioral Health / Functional Medicine / GLP-1 Clinic",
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
