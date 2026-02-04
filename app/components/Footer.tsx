"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  Facebook,
  Linkedin,
  Instagram,
  Twitter,
  ArrowRight,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-100 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/logo.png"
                alt="K-Tech Logo"
                width={40}
                height={40}
                className="object-contain"
                priority
              />
              <span className="font-bold text-xl">K-Tech</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Scalable infrastructure and long-term digital assets for businesses
              of all sizes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About" },
                { href: "/services", label: "Services" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                    <ArrowRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-white mb-4">Services</h3>
            <ul className="space-y-2">
              {[
                "SEO & SEM",
                "Web Development",
                "App Development",
                "Automation",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="/services"
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+923117434547"
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm flex items-center gap-2"
                >
                  <Phone size={16} />
                  +92 311 7434547
                </a>
              </li>
              <li>
                <a
                  href="mailto:ktech1217@gmail.com"
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm flex items-center gap-2 break-all"
                >
                  <Mail size={16} />
                  ktech1217@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <h3 className="font-bold text-white mb-4">Follow Us</h3>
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
              { icon: Twitter, href: "https://x.com/ktechbyumar", label: "X" },
            ].map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-colors"
                  aria-label={social.label}
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>
            &copy; {currentYear} K-Tech Digital Solutions. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
