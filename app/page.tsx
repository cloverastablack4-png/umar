import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle,
  Zap,
  Globe,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Umar Javed | SEO Expert & Digital Solutions",
  description:
    "Umar Javed — SEO Expert with 3+ years of experience. Founder of K-Tech Digital Solutions.",
};

export default function Home() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description:
        "Optimized for performance and speed, ensuring the best user experience.",
    },
    {
      icon: TrendingUp,
      title: "Growth Focused",
      description:
        "Data-driven strategies to grow your business and increase conversions.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description:
        "Scalable solutions designed to reach customers worldwide with local expertise.",
    },
  ];

  const stats = [
    { number: "50+", label: "Clients" },
    { number: "150+", label: "Projects" },
    { number: "3+", label: "Years Experience" },
    { number: "30+", label: "Team Members" },
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* HERO */}
      <section className="bg-gradient-to-br from-white via-gray-50 to-blue-50">
        <div className="container mx-auto px-6 py-20 lg:flex lg:items-center lg:gap-12">
          <div className="lg:w-1/2">
            <p className="text-blue-600 font-semibold mb-2 flex items-center gap-2">
              <CheckCircle size={18} />
              Digital Growth & SEO
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Umar Javed
            </h1>
            <p className="text-lg text-blue-600 font-semibold mb-4">
              SEO Expert & Founder, K-Tech Digital Solutions
            </p>
            <p className="text-base text-gray-700 max-w-2xl mb-6">
              I help businesses build scalable digital ecosystems that drive
              growth, increase visibility, and create long-term assets. With
              3+ years of hands-on experience in SEO, content strategy, and
              technical optimization, I focus on measurable results and
              sustainable growth.
            </p>

            <div className="flex gap-4">
              <Link
                href="/contact"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
              >
                Work With Me
              </Link>
              <Link
                href="/services"
                className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50"
              >
                Our Services
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm text-gray-700">
              <div>
                <div className="text-2xl font-bold text-blue-600">30+</div>
                <div className="text-xs">Team Members</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">5</div>
                <div className="text-xs">Departments</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">50+</div>
                <div className="text-xs">Clients</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">150+</div>
                <div className="text-xs">Projects</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block lg:w-1/2">
            <div className="w-[400px] h-[400px] mx-auto rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/founder-pic.jpg"
                alt="Umar Javed - Founder"
                width={400}
                height={400}
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <div key={i}>
                <div className="text-4xl font-bold text-blue-400">{s.number}</div>
                <div className="mt-2 text-sm text-gray-200">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Why Choose K-Tech?</h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              We combine expertise, creativity, and measurable processes to
              deliver growth-focused digital products and campaigns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="p-6 border rounded-2xl">
                  <Icon size={36} className="text-blue-600 mb-4" />
                  <h3 className="font-semibold mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-600">{f.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white text-center">
        <div className="container mx-auto px-6">
          <h3 className="text-2xl font-bold mb-4">Ready to grow?</h3>
          <p className="mb-6 max-w-2xl mx-auto text-gray-100">
            Work with K-Tech and Umar Javed to increase organic traffic,
            improve conversions, and build a lasting online presence.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold">
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
