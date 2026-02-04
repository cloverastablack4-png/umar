import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Umar Javed | SEO Expert & Founder of K-Tech Digital Solutions",
  description: "Umar Javed - SEO Expert with 3+ years of experience. Founder of K-Tech Digital Solutions, specializing in digital marketing, web development, and scalable infrastructure.",
  keywords: "SEO Expert, Digital Marketing, Web Development, K-Tech Digital Solutions, Umar Javed",
  metadataBase: new URL("https://umaljaved.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://umaljaved.com",
    title: "Umar Javed | SEO Expert & Founder of K-Tech Digital Solutions",
    description: "Umar Javed - SEO Expert with 3+ years of experience. Founder of K-Tech Digital Solutions.",
    siteName: "K-Tech Digital Solutions",
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://umaljaved.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaOrganization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "K-Tech Digital Solutions",
    url: "https://umaljaved.com",
    logo: "https://umaljaved.com/logo.png",
    description: "K-Tech Digital Solutions - Scalable Infrastructure & Digital Excellence",
    sameAs: [
      "https://www.facebook.com/ktech",
      "https://www.instagram.com/ktech",
      "https://www.linkedin.com/company/ktech",
    ],
    contact: {
      "@type": "ContactPoint",
      contactType: "Sales",
      telephone: "+923117434547",
      email: "ktech1217@gmail.com",
    },
  };

  const schemaPerson = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Umar Javed",
    url: "https://umaljaved.com",
    jobTitle: "SEO Expert & Founder",
    worksFor: {
      "@type": "Organization",
      name: "K-Tech Digital Solutions",
    },
    knowsLanguage: ["en", "ur"],
    sameAs: [
      "https://www.linkedin.com/in/umaljaved",
      "https://twitter.com/umaljaved",
    ],
  };

  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaOrganization),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaPerson),
          }}
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://umaljaved.com" />
      </head>
      <body className={`${inter.variable} antialiased bg-white text-gray-900`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
