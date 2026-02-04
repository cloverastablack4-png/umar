import type { Metadata } from "next";
import Image from "next/image";
import {
  CheckCircle,
  Award,
  Lightbulb,
  Users,
  Facebook,
  Linkedin,
  Instagram,
  Twitter,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Umar Javed | 3+ Years SEO & Digital Expertise",
  description:
    "Learn about Umar Javed's journey in digital marketing and SEO. Discover his vision for building digital ecosystems and core skills in web development, marketing, and automation.",
  openGraph: {
    title: "About Umar Javed",
    description: "Discover Umar Javed's expertise and vision in digital solutions.",
  },
};

export default function About() {
  const skills = [
    {
      category: "SEO & Digital Marketing",
      items: ["Keyword Research", "On-Page SEO", "Technical SEO", "Link Building", "Content Strategy"],
    },
    {
      category: "Web Development",
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Full-Stack Development"],
    },
    {
      category: "Business Strategy",
      items: ["Digital Transformation", "Growth Strategy", "Scalability", "Brand Development", "Market Analysis"],
    },
    {
      category: "Automation & Tech",
      items: ["Workflow Automation", "API Integration", "Database Design", "DevOps", "Cloud Solutions"],
    },
  ];

  const milestones = [
    {
      icon: Award,
      year: "2021",
      title: "Started Digital Journey",
      description:
        "Began working as a freelancer, helping small businesses improve their online presence.",
    },
    {
      icon: Users,
      year: "2022",
      title: "Founded K-Tech Digital Solutions",
      description:
        "Assembled a team of 30+ experts across 5 departments to deliver comprehensive digital solutions.",
    },
    {
      icon: Lightbulb,
      year: "2023",
      title: "100+ Successful Projects",
      description:
        "Reached a milestone of 100+ projects delivered, helping businesses achieve their digital goals.",
    },
    {
      icon: CheckCircle,
      year: "2024",
      title: "Industry Recognition",
      description:
        "Recognized as a leading digital solutions provider with proven track record of success.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white to-blue-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Umar Javed
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Digital innovator and entrepreneur dedicated to building scalable
              digital ecosystems that drive growth, increase visibility, and
              create long-term value for businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Who I Am - Two Column Layout */}
          <div className="max-w-6xl mx-auto mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Who I Am
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Text Content */}
              <div className="space-y-6 text-gray-600 leading-relaxed text-base">
                <p>
                  With over <strong>3 years of experience</strong> in digital
                  marketing, SEO, and web development, I've dedicated my career to
                  helping businesses unlock their digital potential. What started
                  as a passion for solving complex problems has evolved into a
                  mission to transform how companies approach their digital
                  presence.
                </p>
                <p>
                  My philosophy is simple: <strong>digital success</strong> isn't
                  just about beautiful websites or clever marketing campaigns—it's
                  about building <strong>scalable digital ecosystems</strong> that
                  create sustainable growth and long-term competitive advantages.
                </p>
                <p>
                  In 2022, I founded <strong>K-Tech Digital Solutions</strong> to
                  scale this vision. Today, we have a team of 30+ skilled experts
                  across 5 departments, delivering comprehensive solutions that
                  combine strategy, technology, and creativity.
                </p>
                <p>
                  Whether it's optimizing a website for search engines, developing
                  a custom web application, or designing a complete digital
                  transformation strategy, I'm committed to delivering results that
                  exceed expectations and drive meaningful business impact.
                </p>

                {/* Connect with Me Section */}
                <div className="pt-8 border-t border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    Connect with Me
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {[
                      {
                        icon: Facebook,
                        href: "https://www.facebook.com/share/1GMiwz3Fdk/",
                        label: "Facebook",
                      },
                      {
                        icon: Linkedin,
                        href: "https://www.linkedin.com/in/umar-javed-286945380/",
                        label: "LinkedIn",
                      },
                      {
                        icon: Instagram,
                        href: "https://www.instagram.com/techvibes147?igsh=MTJsOGE5MzU5OGg0Mw==",
                        label: "Instagram",
                      },
                      {
                        icon: Twitter,
                        href: "https://x.com/ktechbyumar",
                        label: "X",
                      },
                    ].map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                          aria-label={social.label}
                          title={social.label}
                        >
                          <Icon size={20} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Founder Image */}
              <div className="flex justify-center lg:justify-end">
                <Image
                  src="/founder-pic.jpg"
                  alt="Umar Javed - Founder of K-Tech Digital Solutions"
                  width={500}
                  height={600}
                  className="rounded-2xl shadow-lg object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* My Journey Section */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              My Journey
            </h2>
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
              <p>
                My career in digital solutions began with a simple observation:
                most businesses struggle to leverage technology effectively. This
                realization fueled my decision to dive deep into SEO, web
                development, and digital marketing to become a trusted advisor for
                business transformation.
              </p>
              <p>
                Over the years, I've worked with startups, SMEs, and enterprises,
                each project reinforcing my belief that <strong>success requires
                more than just technical skills</strong>—it demands strategic
                thinking, customer empathy, and relentless commitment to results.
              </p>
              <p>
                Today, through K-Tech Digital Solutions, I'm building a legacy of
                digital transformation stories. Our team's diverse expertise
                ensures we can tackle challenges from multiple angles and deliver
                solutions that truly move the needle for our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Lightbulb
              size={48}
              className="mx-auto text-blue-600 mb-6"
            />
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              My Vision
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              I envision a world where every business, regardless of size, has
              access to world-class digital solutions that empower them to compete
              globally. By combining cutting-edge technology, strategic thinking,
              and human-centered design, we create digital ecosystems that not
              only solve today's challenges but build the foundation for tomorrow's
              success.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Career Milestones
          </h2>
          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, idx) => {
              const Icon = milestone.icon;
              return (
                <div key={idx} className="flex gap-8 mb-12 last:mb-0">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-600 text-white">
                      <Icon size={24} />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-bold text-blue-600">
                      {milestone.year}
                    </p>
                    <h3 className="text-xl font-bold text-gray-900 mt-1">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-600 mt-2">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Core Skills & Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skillGroup, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-blue-600 transition-colors"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {skillGroup.category}
                </h3>
                <ul className="space-y-3">
                  {skillGroup.items.map((skill, skillIdx) => (
                    <li
                      key={skillIdx}
                      className="flex items-center gap-3 text-gray-600"
                    >
                      <CheckCircle
                        size={18}
                        className="text-green-500 flex-shrink-0"
                      />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's Collaborate
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Ready to transform your business with digital solutions? Let's discuss
            your goals and create a winning strategy together.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </>
  );
}
