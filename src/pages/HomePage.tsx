import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import MetricsTrayCounters from "@/components/sections/metrics/MetricsTrayCounters";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="Healthcare Business Ops"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Medical Practice Management"
          title="Optimize practice operations. Focus on care."
          description="Streamlining day-to-day operations for medical practices. We handle administration so you can focus on patient care."
          primaryButton={{
            text: "Schedule Consultation",
            href: "#contact-dark-form-card"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/office-arrangement-with-partitions_52683-99758.jpg"
          imageAlt="office workspace with partitions"
          introDelay={1.2}
          kpis={[
            {
              label: "Efficiency gain",
              value: "30%",
              delta: "+30%",
              trend: [
                12,
                15,
                18,
                22,
                26,
                30
              ]
            },
            {
              label: "Admin hours saved",
              value: "20 hrs",
              delta: "+20%"
            },
            {
              label: "Practice rating",
              value: "99%",
              trend: [
                92,
                94,
                95,
                97,
                98,
                99
              ]
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="Healthcare Business Ops optimizes day-to-day medical practice administration, empowering clinical teams to focus fully on delivering exceptional patient care."
          items={[
            {
              icon: "clipboard-list",
              title: "Streamlined Workflows",
              description: "Optimize daily practice administration and scheduling without increasing internal staff workload."
            },
            {
              icon: "trending-up",
              title: "30% Efficiency Gain",
              description: "Proven operational improvements that reduce administrative bottlenecks and lower clinic overhead."
            },
            {
              icon: "shield-check",
              title: "Regulatory Compliance",
              description: "Dedicated support designed around strict medical standards and practice guidelines."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Our Services"
          title="Comprehensive Administrative Management"
          description="Tailored solutions for your clinic's daily operational challenges."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/contemporary-room-workplace-office-supplies-concept_53876-16311.jpg"
          items={[
            {
              tag: "EHR & Admin",
              title: "System Integration",
              description: "Seamless operational workflow between practice tools and staff.",
              tags: [
                "EHR Systems",
                "Patient Intake",
                "Billing Ops",
                "Staff Rotas"
              ]
            },
            {
              title: "Efficiency Gain",
              description: "Average operational improvement delivered across client practices.",
              value: "30%",
              valueLabel: "operational efficiency gain"
            },
            {
              title: "Scheduling & Patient Flow",
              description: "Optimize daily intake and appointment systems for better clinic throughput.",
              imageSrc: "https://img.b2bpic.net/free-photo/corporate-workers-brainstorming-together_23-2148804529.jpg",
              imageAlt: "Corporate workers brainstorming together"
            },
            {
              title: "Operational Oversight",
              description: "Clear tracking of practice admin tasks and regulatory compliance items.",
              rows: [
                {
                  label: "Staff Credentialing",
                  value: "Completed"
                },
                {
                  label: "Quarterly Audit",
                  value: "In Progress"
                },
                {
                  label: "HIPAA Training",
                  value: "Scheduled"
                }
              ]
            },
            {
              title: "Compliance & Training",
              description: "Keep staff updated on healthcare regulations and best operational standards.",
              imageSrc: "https://img.b2bpic.net/free-photo/business-colleagues-banner-concept-with-copy-space_23-2149601493.jpg",
              imageAlt: "Business colleagues banner concept with copy space"
            },
            {
              title: "Practice Support",
              description: "Consistent administrative coverage across daily clinic operations.",
              value: "100%",
              valueLabel: "dedicated operational focus"
            }
          ]}
        />
      </div>

      <div id="metrics-tray-counters" data-webild-section="MetricsTrayCounters" data-webild-section-id="MetricsTrayCounters-1" data-section="metrics-tray-counters">
        <MetricsTrayCounters
          tag={{
            text: "Practice Results",
            icon: "TrendingUp"
          }}
          title="Measurable Impact on Your Clinic"
          description="Proven operational improvements and administrative efficiency for growing medical practices."
          items={[
            {
              value: "30%",
              label: "Operational Efficiency Gain"
            },
            {
              value: "45%",
              label: "Reduction in Admin Workload"
            },
            {
              value: "98%",
              label: "Billing Accuracy Rate"
            },
            {
              value: "15+",
              label: "Years Managing Practices"
            }
          ]}
          ariaLabel="Key performance metrics and practice results"
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Client Success"
          title="Trusted by Healthcare Providers"
          items={[
            {
              company: "Apex Medical Clinic",
              quote: "Their support transformed our patient flow instantly. Practice operations now run with total clarity and zero administrative backlog.",
              name: "Dr. Sarah Miller",
              role: "Clinic Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-working-as-doctor_23-2148827830.jpg",
              imageAlt: "Woman working as doctor",
              stats: [
                {
                  label: "Admin time saved",
                  value: "15 hrs weekly"
                },
                {
                  label: "Efficiency gain",
                  value: "30%"
                }
              ]
            },
            {
              company: "Oakridge Pediatrics",
              quote: "They reduced our administrative headaches significantly, allowing our clinical team to focus completely on patient care.",
              name: "Dr. Elena Russo",
              role: "Lead Pediatrician",
              imageSrc: "https://img.b2bpic.net/free-photo/serious-doctor-using-laptop-office_23-2147896160.jpg",
              imageAlt: "Serious doctor using laptop in office",
              stats: [
                {
                  label: "Paperwork delay",
                  value: "Down 40%"
                },
                {
                  label: "Patient retention",
                  value: "98%"
                }
              ]
            },
            {
              company: "Beacon Health Practice",
              quote: "Reliable, thorough, and highly professional team. The best operational partnership we have ever had for practice administration.",
              name: "Connor Okafor",
              role: "Practice Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/angry-businessman-looking-smartphone_23-2147705236.jpg",
              imageAlt: "Angry businessman looking at smartphone",
              stats: [
                {
                  label: "Processing accuracy",
                  value: "99%"
                },
                {
                  label: "Operational gain",
                  value: "30%"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Support"
          title="Frequently asked"
          highlight="questions"
          items={[
            {
              title: "What medical practices do you serve?",
              description: "We support a wide range of specialty and primary care medical practices across all administrative operations."
            },
            {
              title: "How do we get started with your services?",
              description: "Schedule a discovery call with our team so we can assess your clinic's specific operational needs."
            },
            {
              title: "Are your operational processes HIPAA compliant?",
              description: "Absolutely. All our administrative workflows and patient management standards fully adhere to strict HIPAA regulations."
            },
            {
              title: "Do you offer remote or on-site support?",
              description: "Yes, we provide flexible, scalable remote administrative assistance as well as dedicated on-site operational support."
            },
            {
              title: "How do you optimize practice administrative efficiency?",
              description: "We audit daily workflows and implement streamlined management procedures, delivering up to a 30% operational efficiency gain."
            }
          ]}
          help={{
            label: "Direct Support",
            title: "Still have questions?",
            description: "Speak directly with Chloe Barnes and our practice operations team.",
            cta: {
              text: "Contact Us",
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/positive-friendly-business-company-executive-manager-sitting-inside-agency-space-caucasian-young-adult-woman-sitting-office-workspace-while-smiling-heartily-camera_482257-40707.jpg",
            imageAlt: "Positive friendly business company executive manager sitting inside agency space. Caucasian young adult woman sitting in office workspace while smiling heartily at camera."
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="Ready to Streamline Your Practice Operations?"
          formTitle="Schedule Your Consultation"
          fields={{
            name: "Full Name",
            email: "Email Address",
            company: "Practice Name",
            message: "Operational Needs"
          }}
          placeholders={{
            name: "Dr. Sarah Jenkins",
            email: "hello@healthcarebusinessops.com",
            company: "Oakridge Medical Center",
            message: "Tell us about your practice operations and staffing needs"
          }}
          submitText="Schedule Consultation"
          sendingText="Sending Request..."
          successText="Thank you. We will contact your clinic shortly."
          errorText="Something went wrong. Please try again."
          imageSrc="https://img.b2bpic.net/free-photo/ambitious-women-executives-collaborating-diverse-work-environment_482257-114092.jpg"
          imageAlt="Ambitious women executives collaborating in a diverse work environment"
          ariaLabel="Contact Healthcare Business Ops"
        />
      </div>
    </>
  );
}
