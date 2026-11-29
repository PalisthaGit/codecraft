import { Metadata } from "next";

const title       = "Free Online Python Compiler – Run Python in Your Browser | CodingBanana";
const description =
  "Write and run Python code instantly in your browser — no install, no signup. " +
  "Supports print, loops, functions, lists, dictionaries, input(), math and random. " +
  "Perfect for beginners learning Python.";
const url         = "https://www.codingbanana.com/compiler/python";

export const metadata: Metadata = {
  title,
  description,

  // Canonical + robots
  alternates: { canonical: url },
  robots: { index: true, follow: true },

  // Open Graph — controls the preview card when shared on social media
  openGraph: {
    title,
    description,
    url,
    siteName: "CodingBanana",
    type: "website",
    locale: "en_US",
  },

  // Twitter / X card
  twitter: {
    card: "summary",
    title,
    description,
    site: "@codingbanana",
  },

  // Extra keywords hint (not a ranking factor but harmless)
  keywords: [
    "python compiler online",
    "run python in browser",
    "online python interpreter",
    "python playground",
    "learn python online",
    "python for beginners",
    "codingbanana python",
  ],
};

export default function PythonCompilerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // JSON-LD structured data — helps search engines understand this is a tool
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "CodingBanana Python Compiler",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any (runs in browser)",
    url,
    description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: {
      "@type": "Organization",
      name: "CodingBanana",
      url: "https://www.codingbanana.com",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
