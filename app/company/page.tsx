import type { Metadata } from "next";
import {
  Zap,
  TrendingUp,
  Users,
  Rocket,
  Award,
  Globe,
} from "lucide-react";

export const metadata: Metadata = {
  title: "K-Tech Digital Solutions | Scalable Infrastructure & Digital Excellence",
  description:
    "K-Tech Digital Solutions - Building scalable infrastructure and long-term digital assets. 30+ skilled experts across 5 departments delivering comprehensive solutions.",
  openGraph: {
    title: "K-Tech Digital Solutions",
    description:
      "Scalable infrastructure and long-term digital assets for business growth.",
  },
};

export default function Company() {
  const values = [
    {
      icon: Rocket,
      title: "Innovation First",
      description:
        "We constantly push boundaries to develop cutting-edge solutions that solve real business problems.",
    },
    {
      icon: Users,
      title: "Client-Centric",
      description:
        "Your success is our success. We work closely with clients to understand needs and deliver tailored solutions.",
    },
    {
      icon: TrendingUp,
      title: "Results Driven",
      description:
        "Every strategy, every line of code, every campaign is designed to deliver measurable business impact.",
    },
    {
      icon: Award,
      title: "Quality Excellence",
      description:
        "We maintain the highest standards in everything we do, ensuring world-class results every time.",
    },
    {
      icon: Globe,
      title: "Global Mindset",
      description:
        "With diverse expertise and international experience, we understand global markets and local nuances.",
    },
    {
      icon: Zap,
      title: "Agile & Efficient",
      description:
        "Fast-paced, adaptive, and responsive—we deliver results quickly without compromising quality.",
    },
  ];

  const departments = [
    {
      name: "Web Development",
      description: "Next.js, React, TypeScript, and full-stack solutions",
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "App Development",
      description: "Mobile and cross-platform applications",
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "SEO & Digital Marketing",
      description: "Strategic growth and online visibility",
      color: "from-orange-500 to-red-500",
    },
    {
      name: "Automation & Tech",
      description: "Workflow optimization and technical infrastructure",
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "Business Strategy",
      description: "Digital transformation and growth planning",
      color: "from-indigo-500 to-blue-500",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-blue-900 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              K-Tech Digital Solutions
            </h1>
            <p className="text-xl text-blue-100">
              Building scalable infrastructure and long-term digital assets that
              drive sustainable growth and competitive advantage.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              About K-Tech
            </h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                Founded in 2022, <strong>K-Tech Digital Solutions</strong> is a
                forward-thinking digital agency dedicated to helping businesses
                build sustainable, scalable digital ecosystems. We combine
                strategic thinking, cutting-edge technology, and creative
                excellence to deliver transformative solutions.
              </p>
              <p>
                Our approach is built on a simple principle: <strong>long-term
                value creation</strong>. Rather than quick fixes, we develop
                digital assets that grow with your business and create
                competitive advantages that last.
              </p>
              <p>
                With a team of <strong>30+ skilled experts</strong> spread across
                5 specialized departments, we have the capability to deliver
                comprehensive solutions—from strategy and development to
                marketing and automation—all under one roof.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scalable Infrastructure Section */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Zap size={48} className="mx-auto text-blue-600 mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Scalable Infrastructure at Core
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Every solution we build is designed for scalability. From cloud
              architecture to database optimization, from API design to DevOps
              pipelines, we ensure your digital infrastructure can grow with your
              business without limitations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {["Cloud Architecture", "DevOps", "Database Design"].map(
                (item, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-6 rounded-lg border-2 border-blue-600"
                  >
                    <p className="font-semibold text-gray-900">{item}</p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Our Departments
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept, idx) => (
              <div
                key={idx}
                className={`bg-gradient-to-br ${dept.color} text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow`}
              >
                <h3 className="text-xl font-bold mb-2">{dept.name}</h3>
                <p className="text-white/90">{dept.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all"
                >
                  <Icon
                    size={40}
                    className="text-blue-600 mb-4"
                  />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold text-blue-400 mb-2">30+</p>
              <p className="text-gray-300">Team Members</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-blue-400 mb-2">5</p>
              <p className="text-gray-300">Departments</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-blue-400 mb-2">150+</p>
              <p className="text-gray-300">Projects Delivered</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-blue-400 mb-2">50+</p>
              <p className="text-gray-300">Happy Clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Partner with K-Tech for Scalable Success
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's build the digital infrastructure that powers your long-term
            growth. Contact us today to discuss your vision.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Start Your Journey
          </a>
        </div>
      </section>
    </>
  );
}
