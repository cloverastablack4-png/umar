import type { Metadata } from "next";
import {
  Search,
  Globe,
  Code,
  Zap,
  Palette,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services | SEO, Web/App Dev, SaaS & More | K-Tech",
  description:
    "K-Tech Digital Solutions Services: SEO, Web Development, App Development, SaaS, Automation, and Branding. Complete digital solutions for business growth.",
  openGraph: {
    title: "Our Services",
    description: "Comprehensive digital solutions tailored to your business needs.",
  },
};

export default function Services() {
  const services = [
    {
      icon: Search,
      title: "SEO & Digital Marketing",
      description:
        "Boost your online visibility and drive organic traffic with data-driven SEO strategies and targeted marketing campaigns.",
      features: [
        "Technical SEO Audits",
        "Keyword Research & Strategy",
        "On-Page & Off-Page Optimization",
        "Content Marketing",
        "Link Building",
        "Local SEO",
        "SEM & Paid Advertising",
      ],
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Code,
      title: "Web Development",
      description:
        "Custom, scalable web applications built with modern technologies and best practices for optimal performance.",
      features: [
        "Next.js & React Development",
        "Full-Stack Solutions",
        "API Development",
        "Database Design",
        "Cloud Deployment",
        "E-Commerce Platforms",
        "Progressive Web Apps",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: "📱",
      title: "App Development",
      description:
        "Native and cross-platform mobile applications designed for user engagement and business growth.",
      features: [
        "iOS & Android Development",
        "React Native Apps",
        "Flutter Development",
        "App UI/UX Design",
        "App Store Optimization",
        "Push Notifications",
        "Analytics Integration",
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Zap,
      title: "SaaS Development",
      description:
        "Build and scale Software-as-a-Service platforms with robust architecture, multi-tenancy, and subscription management.",
      features: [
        "Multi-Tenant Architecture",
        "Payment Integration",
        "User Authentication",
        "Scalable Infrastructure",
        "Analytics Dashboard",
        "API Management",
        "Security & Compliance",
      ],
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Zap,
      title: "Automation & Tech Infrastructure",
      description:
        "Streamline operations with intelligent automation and robust technical infrastructure for scalability and reliability.",
      features: [
        "Workflow Automation",
        "API Integration",
        "DevOps Solutions",
        "Cloud Architecture",
        "CI/CD Pipelines",
        "Database Optimization",
        "System Monitoring",
      ],
      color: "from-indigo-500 to-blue-500",
    },
    {
      icon: Palette,
      title: "Branding & Design",
      description:
        "Create a memorable brand identity with professional design services that reflect your business values and vision.",
      features: [
        "Logo Design",
        "Brand Identity",
        "UI/UX Design",
        "Website Design",
        "Marketing Materials",
        "Brand Guidelines",
        "Design Systems",
      ],
      color: "from-pink-500 to-rose-500",
    },
  ];

  const processSteps = [
    {
      step: 1,
      title: "Discovery & Planning",
      description:
        "We understand your goals, challenges, and vision to create a tailored strategy.",
    },
    {
      step: 2,
      title: "Design & Development",
      description:
        "Our expert team designs and builds solutions using best practices and latest technologies.",
    },
    {
      step: 3,
      title: "Testing & QA",
      description:
        "Rigorous testing ensures quality, performance, and security across all aspects.",
    },
    {
      step: 4,
      title: "Launch & Support",
      description:
        "We deploy your solution and provide ongoing support for optimal performance.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white to-blue-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-600">
              Comprehensive digital solutions designed to drive growth, increase
              visibility, and create long-term value for your business.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, idx) => {
              const Icon = typeof service.icon === "string" ? null : (service.icon as any);
              return (
                <div
                  key={idx}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all"
                >
                  {/* Header */}
                  <div
                    className={`bg-gradient-to-r ${service.color} text-white p-8`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        {Icon ? (
                          <Icon size={40} className="mb-3" />
                        ) : (
                          <span className="text-4xl mb-3 block">{service.icon as string}</span>
                        )}
                        <h3 className="text-2xl font-bold">{service.title}</h3>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <p className="text-gray-600 mb-6">{service.description}</p>

                    {/* Features */}
                    <div>
                      <p className="text-sm font-bold text-gray-900 mb-3">
                        What's Included:
                      </p>
                      <ul className="space-y-2">
                        {service.features.map((feature, fIdx) => (
                          <li
                            key={fIdx}
                            className="flex items-start gap-3 text-sm text-gray-600"
                          >
                            <span className="text-blue-600 font-bold">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA */}
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <a
                        href="/contact"
                        className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors group"
                      >
                        Learn More
                        <ArrowRight
                          size={18}
                          className="ml-2 group-hover:translate-x-1 transition-transform"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Our Process
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {processSteps.map((item, idx) => (
                <div key={idx} className="flex gap-8">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-600 text-white font-bold text-xl">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-grow pt-2">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Why Choose K-Tech?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Expertise",
                  description:
                    "30+ skilled professionals with deep expertise across all technologies.",
                },
                {
                  title: "Results-Driven",
                  description:
                    "Every solution is designed to deliver measurable business impact.",
                },
                {
                  title: "Scalability",
                  description:
                    "Built for growth—solutions scale with your business needs.",
                },
                {
                  title: "Innovation",
                  description:
                    "We stay ahead of trends and use cutting-edge technologies.",
                },
                {
                  title: "Support",
                  description:
                    "Ongoing support and optimization after launch.",
                },
                {
                  title: "Partnership",
                  description:
                    "We're invested in your success as long-term partners.",
                },
              ].map((item, idx) => (
                <div key={idx} className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Technology Stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "Next.js",
              "React",
              "TypeScript",
              "Tailwind CSS",
              "Node.js",
              "Python",
              "PostgreSQL",
              "MongoDB",
              "Docker",
              "Kubernetes",
              "AWS",
              "Google Cloud",
              "GitHub",
              "CI/CD",
              "React Native",
              "Firebase",
            ].map((tech, idx) => (
              <div
                key={idx}
                className="bg-gray-800 px-4 py-3 rounded-lg text-center font-semibold text-blue-300"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss which service is right for your needs and create a
            winning strategy together.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Get a Free Consultation
          </a>
        </div>
      </section>
    </>
  );
}
