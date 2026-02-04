import type { Metadata } from "next";
import {
  Code2,
  Smartphone,
  BarChart3,
  Zap,
  Briefcase,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Team | 30+ Skilled Digital Experts at K-Tech",
  description:
    "Meet the K-Tech team: 30+ skilled professionals across 5 departments (Web Dev, App Dev, SEO, Digital Marketing, Automation). Experts dedicated to digital excellence.",
  openGraph: {
    title: "Our Team",
    description: "30+ skilled experts dedicated to digital excellence.",
  },
};

export default function Team() {
  const departments = [
    {
      icon: Code2,
      name: "Web Development",
      members: 7,
      description:
        "Expert full-stack developers building scalable, performant web applications using modern technologies.",
      specialties: [
        "Next.js & React",
        "TypeScript",
        "Tailwind CSS",
        "Backend APIs",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Smartphone,
      name: "App Development",
      members: 6,
      description:
        "Specialized developers creating native and cross-platform mobile applications.",
      specialties: [
        "React Native",
        "Swift",
        "Kotlin",
        "Flutter",
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: BarChart3,
      name: "SEO & Digital Marketing",
      members: 8,
      description:
        "Strategic marketers and SEO specialists driving visibility, traffic, and conversions.",
      specialties: [
        "Technical SEO",
        "Content Strategy",
        "Paid Ads",
        "Analytics",
      ],
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Zap,
      name: "Automation & Tech",
      members: 5,
      description:
        "Engineers automating workflows and building robust technical infrastructure.",
      specialties: [
        "DevOps",
        "Cloud Architecture",
        "API Integration",
        "Automation",
      ],
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Briefcase,
      name: "Business Strategy",
      members: 4,
      description:
        "Strategic advisors helping businesses plan digital transformation and growth.",
      specialties: [
        "Digital Strategy",
        "Business Analysis",
        "Project Management",
        "Consulting",
      ],
      color: "from-indigo-500 to-blue-500",
    },
  ];

  const expertise = [
    "Web Development (Next.js, React, TypeScript)",
    "Mobile App Development (React Native, Native iOS/Android)",
    "SEO & Search Marketing",
    "Content Strategy & Marketing",
    "Cloud Architecture & DevOps",
    "Database Design & Optimization",
    "API Development & Integration",
    "Business Strategy & Consulting",
    "Project Management & Leadership",
    "Quality Assurance & Testing",
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white to-blue-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Meet Our Expert Team
            </h1>
            <p className="text-xl text-gray-600">
              30+ skilled professionals dedicated to delivering digital excellence
              across 5 specialized departments.
            </p>
          </div>
        </div>
      </section>

      {/* Team Statistics */}
      <section className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold text-blue-400 mb-2">30+</p>
              <p className="text-gray-300">Total Team Members</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-blue-400 mb-2">5</p>
              <p className="text-gray-300">Specialized Departments</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-blue-400 mb-2">15+</p>
              <p className="text-gray-300">Years Combined Experience</p>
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {departments.map((dept, idx) => {
              const Icon = dept.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {/* Header */}
                  <div
                    className={`bg-gradient-to-r ${dept.color} text-white p-8`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <Icon size={32} className="mb-3" />
                        <h3 className="text-2xl font-bold mb-1">
                          {dept.name}
                        </h3>
                        <p className="text-white/90 text-sm">
                          {dept.members}+ Team Members
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <p className="text-gray-600 mb-6">{dept.description}</p>

                    {/* Specialties */}
                    <div>
                      <p className="text-sm font-bold text-gray-900 mb-3">
                        Key Specialties:
                      </p>
                      <ul className="grid grid-cols-2 gap-2">
                        {dept.specialties.map((specialty, specIdx) => (
                          <li
                            key={specIdx}
                            className="text-sm bg-gray-100 text-gray-700 px-3 py-2 rounded-lg"
                          >
                            {specialty}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Expertise Section */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            What We Can Do
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {expertise.map((skill, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-600 transition-colors"
                >
                  <p className="font-semibold text-gray-900">{skill}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Collaboration Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              How We Collaborate
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our teams work seamlessly together using agile methodologies,
              regular communication, and shared goals. We believe that the best
              solutions come from diverse perspectives and collaborative problem-solving.
              Whether you need a single expert or a full team working on your
              project, we're equipped to deliver world-class results.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              {[
                {
                  title: "Agile Methodology",
                  description: "Fast-paced, iterative development with regular updates",
                },
                {
                  title: "Cross-Department Collaboration",
                  description:
                    "Departments work together seamlessly for comprehensive solutions",
                },
                {
                  title: "Client Partnership",
                  description:
                    "Your goals guide our work; transparent communication throughout",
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

      {/* Growth & Development Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Continuous Growth & Excellence
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Our team members are constantly learning, upgrading their skills,
              and staying at the forefront of technology and industry trends. We
              invest in training, certifications, and professional development to
              ensure we deliver the latest and best solutions to our clients.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Work with Our Team?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and find the perfect team composition to
            bring your vision to life.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Start Your Project
          </a>
        </div>
      </section>
    </>
  );
}
