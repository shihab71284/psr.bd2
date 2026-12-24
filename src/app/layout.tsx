import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "./globals.css";
import WhatsAppButton from "../components/WhatsAppButton";
import ChatAssistant from "../components/ChatAssistant";
import CookieConsentBanner from "../components/CookieConsentBanner";

export const viewport: Viewport = {
  themeColor: "#059669",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://psr.bd"),
  manifest: "/manifest.webmanifest",
  title: "BTCP | Bangladesh Tax Compliance Platform — PSR.BD",
  description: "কর আইনজীবী, ডেভেলপার ও ক্লায়েন্টদের জন্য psr.bd - সমন্বিত আয়কর আইন ২০২৩ ও পিএসআর (Proof of Submission of Return) অডিট কমপ্লায়েন্স প্ল্যাটফর্ম, চট্টগ্রাম চেম্বার ও অডিট রিস্ক চেকার।",
  keywords: [
    "পিএসআর সনদ",
    "PSR Bangladesh",
    "আয়কর আইন ২০২৩",
    "ট্যাক্স কমপ্লায়েন্স প্ল্যাটফর্ম",
    "কর আইনজীবী চট্টগ্রাম",
    "ধারা ২৬৪ পিএসআর",
    "ধারা ১০৪ অডিট শিল্ড",
    "btcp bd",
    "psr.bd"
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/icon-192.png",
  },
  openGraph: {
    title: "BTCP | Bangladesh Tax Compliance Platform — PSR.BD",
    description: "কর আইনজীবী, ডেভেলপার ও ক্লায়েন্টদের জন্য psr.bd - সমন্বিত আয়কর আইন ২০২৩ ও পিএসআর (Proof of Submission of Return) অডিট কমপ্লায়েন্স প্ল্যাটফর্ম, উন্মুক্ত ব্লগ ও অডিট রিস্ক চেকার।",
    locale: "bn_BD",
    type: "website",
    url: "https://psr.bd",
    siteName: "BTCP — PSR.BD",
    images: [
      {
        url: "https://psr.bd/og-image.svg",
        width: 1200,
        height: 630,
        alt: "BTCP Bangladesh Tax Compliance Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCP | Bangladesh Tax Compliance Platform — PSR.BD",
    description: "কর আইনজীবী, ডেভেলপার ও ক্লায়েন্টদের জন্য psr.bd - সমন্বিত আয়কর আইন ২০২৩ ও পিএসআর অডিট কমপ্লায়েন্স প্ল্যাটফর্ম।",
    images: ["https://psr.bd/og-image.svg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": [
    "LocalBusiness",
    "LegalService",
    "TaxConsultant"
  ],
  "@id": "https://psr.bd/#localbusiness",
  name: "BTCP — Bangladesh Tax Compliance Platform (PSR.BD)",
  alternateName: [
    "BTCP",
    "PSR.BD"
  ],
  description: "Specialized tax legal and compliance chamber in Chittagong at 114, Alkaran, GPO, Kotowali. Authoritative legal consultation for Section 264 Proof of Submission of Return (PSR) certification for Section 264 services, Section 104 Audit Shield simulations (15% growth audit protection), Section 166 books-of-accounts and cash loan compliance, and chamber management.",
  url: "https://psr.bd/",
  logo: "https://psr.bd/favicon.svg",
  image: "https://psr.bd/og-image.svg",
  telephone: "+8801578-367800",
  email: "support@psr.bd",
  "priceRange": "$$",
  currenciesAccepted: "BDT",
  paymentAccepted: "Cash, Bank Transfer, bKash, Nagad",
  founder: {
    "@type": "Person",
    "@id": "https://psr.bd/#founder",
    name: "S M Sihabul Islam"
  },
  knowsAbout: [
    "Income Tax Act 2023 (Bangladesh)",
    "Proof of Submission of Return (PSR) under Section 264",
    "Section 104 audit shield",
    "Section 166 books of accounts",
    "Individual income tax return filing in Bangladesh",
    "Tax client, return and deadline management"
  ],
  serviceType: [
    "Tax compliance platform",
    "PSR preparation and verification support",
    "Audit risk checking",
    "Tax chamber client and return management"
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "114, Alkaran, GPO, Kotowali",
    addressLocality: "Chittagong",
    "addressRegion": "Chittagong Division",
    postalCode: "4000",
    "addressCountry": "BD"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 22.3353,
    longitude: 91.8340
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday"
      ],
      opens: "09:30",
      closes: "19:30"
    }
  ],
  areaServed: [
    {
      "@type": "AdministrativeArea",
      name: "Chittagong"
    },
    {
      "@type": "Country",
      name: "Bangladesh"
    }
  ],
  sameAs: [
    "https://github.com/shihab71284"
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Tax Compliance & Legal Services Catalog",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Section 264 PSR (Proof of Submission of Return) Certification Support",
          description: "Verification, documentation, and issuance assistance for Proof of Submission of Return (PSR) mandated for statutory services under Section 264 of the Income Tax Act 2023."
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Section 104 Audit Shield & Tax Growth Protection Verification",
          description: "Simulation and quantitative validation of the 15% year-over-year income growth benchmark providing statutory protection against return audit under Section 104."
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Section 166 Books-of-Accounts & Cash Loan Audit Compliance Check",
          description: "Auditing accounting ledgers, cash transactions, and informal borrowings exceeding BDT 5,00,000 against Section 166 statutory restrictions to prevent disallowance."
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Tax Lawyer Chamber Dashboard & Client Return Tracking",
          description: "Practice management platform for tax practitioners and lawyers to track client e-TINs, draft return progress, and compliance deadlines across Chittagong tax circles."
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Income Tax Act 2023 Statutory Compliance & Filing",
          description: "Statutory legal interpretation, rectification applications under Section 212, and formal representations before Taxes Zone Chittagong circles and appellate bodies."
        }
      }
    ]
  }
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://psr.bd/#website",
  name: "BTCP — Bangladesh Tax Compliance Platform (PSR.BD)",
  alternateName: ["psr.bd", "BTCP"],
  url: "https://psr.bd/",
  inLanguage: "bn",
  publisher: { "@id": "https://psr.bd/#localbusiness" },
  about: { "@id": "https://psr.bd/#localbusiness" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      inLanguage: "bn",
      name: "psr.bd (BTCP) কী?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "bn",
        text: "psr.bd হলো BTCP — Bangladesh Tax Compliance Platform, বাংলাদেশের আয়কর আইন ২০২৩ অনুযায়ী কর কমপ্লায়েন্সের একটি প্ল্যাটফর্ম। এতে ধারা ২৬৪-এর পিএসআর (Proof of Submission of Return) প্রস্তুতি, ধারা ১০৪-এর অডিট শিল্ড যাচাই, ধারা ১৬৬-এর হিসাব খাতা ট্র্যাকিং, ক্লায়েন্ট ও রিটার্ন ব্যবস্থাপনা এবং ডেডলাইন ট্র্যাকিং রয়েছে।",
      },
    },
    {
      "@type": "Question",
      inLanguage: "en",
      name: "What is psr.bd (BTCP)?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "en",
        text: "psr.bd is BTCP — the Bangladesh Tax Compliance Platform, a tax compliance platform under the Income Tax Act 2023 of Bangladesh. It covers PSR (Proof of Submission of Return) preparation under Section 264, Section 104 audit shield checks, Section 166 books-of-accounts tracking, client and return management, and deadline tracking.",
      },
    },
    {
      "@type": "Question",
      inLanguage: "bn",
      name: "psr.bd কাদের জন্য?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "bn",
        text: "psr.bd মূলত কর আইনজীবী ও ট্যাক্স চেম্বারের জন্য তৈরি, যাতে তারা এক জায়গা থেকে ক্লায়েন্ট, রিটার্ন ও ডেডলাইন পরিচালনা করতে পারেন। সাধারণ করদাতা ও ক্লায়েন্টরাও ফ্রি অডিট রিস্ক সিমুলেটর, ক্যালকুলেটর, ব্লগ ও জ্ঞানভান্ডার ব্যবহার করতে পারেন।",
      },
    },
    {
      "@type": "Question",
      inLanguage: "en",
      name: "Who is psr.bd for?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "en",
        text: "psr.bd is built mainly for tax lawyers and tax chambers, so they can manage clients, returns and deadlines in one place. Individual taxpayers and clients can also use the free audit risk simulator, calculators, blog and knowledge base.",
      },
    },
    {
      "@type": "Question",
      inLanguage: "bn",
      name: "পিএসআর (PSR) কী?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "bn",
        text: "পিএসআর হলো Proof of Submission of Return — আয়কর আইন ২০২৩-এর ধারা ২৬৪ অনুযায়ী রিটার্ন দাখিলের প্রমাণ। psr.bd প্ল্যাটফর্মে পিএসআর প্রস্তুতি ও যাচাই সংক্রান্ত কাজে সহায়তা করা হয়।",
      },
    },
    {
      "@type": "Question",
      inLanguage: "en",
      name: "What is PSR (Proof of Submission of Return)?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "en",
        text: "PSR is the Proof of Submission of Return — evidence that a tax return was filed, under Section 264 of the Income Tax Act 2023. The psr.bd platform helps with PSR preparation and verification work.",
      },
    },
    {
      "@type": "Question",
      inLanguage: "bn",
      name: "ধারা ১০৪ অডিট শিল্ড কী এবং psr.bd-তে এটি কীভাবে যাচাই করা যায়?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "bn",
        text: "আয়কর আইন ২০২৩-এর ধারা ১০৪ অনুযায়ী, পূর্ববর্তী বছরের তুলনায় ১৫% বা তদূর্ধ্ব আয় বৃদ্ধি পেলে স্বনির্ধারণী রিটার্নে অডিট সিলেকশন থেকে আইনি সুরক্ষা পাওয়া যায়। psr.bd-র ফ্রি ইনস্ট্যান্ট সিমুলেটরে পূর্ববর্তী ও চলতি করবর্ষের আয় দিয়ে এই শিল্ড প্রযোজ্য কিনা তাৎক্ষণিকভাবে যাচাই করা যায়।",
      },
    },
    {
      "@type": "Question",
      inLanguage: "en",
      name: "What is the Section 104 audit shield and how can I check it on psr.bd? ",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "en",
        text: "Under Section 104 of the Income Tax Act 2023, a self-assessment return can be legally shielded from audit selection when income grows by 15% or more compared with the previous year. On psr.bd, the free instant simulator checks whether this shield applies using your previous-year and current-year income figures.",
      },
    },
    {
      "@type": "Question",
      inLanguage: "bn",
      name: "ধারা ১৬৬ হিসাব খাতা ট্র্যাকিং কী?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "bn",
        text: "ধারা ১৬৬ অনুযায়ী বাধ্যতামূলক হিসাব খাতা ও ভাউচার সংরক্ষণ করতে হয়। psr.bd হিসাব খাতার ঘাটতি এবং ৫ লক্ষাধিক টাকার অপ্রাতিষ্ঠানিক নগদ ঋণের মতো ঝুঁকি শনাক্ত করতে সহায়তা করে।",
      },
    },
    {
      "@type": "Question",
      inLanguage: "en",
      name: "What is Section 166 books-of-accounts tracking?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "en",
        text: "Section 166 requires maintaining books of accounts and vouchers. psr.bd helps identify gaps in books of accounts and risks such as informal cash loans above BDT 5 lakh.",
      },
    },
    {
      "@type": "Question",
      inLanguage: "bn",
      name: "psr.bd-তে ক্লায়েন্ট ও রিটার্ন ব্যবস্থাপনা কীভাবে কাজ করে?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "bn",
        text: "চেম্বার ড্যাশবোর্ড থেকে ক্লায়েন্ট যোগ করা, তাদের রিটার্ন তৈরি ও ট্র্যাক করা যায়। ফ্রি প্ল্যানে প্রথম ৫ জন ক্লায়েন্ট ও প্রথম ৫টি রিটার্ন (ড্রাফট) অন্তর্ভুক্ত; Pro প্ল্যানে ক্লায়েন্ট ও রিটার্নের সংখ্যায় কোনো সীমা নেই। বিস্তারিত দেখুন https://psr.bd/pricing পেজে।",
      },
    },
    {
      "@type": "Question",
      inLanguage: "en",
      name: "How does client and return management work on psr.bd?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "en",
        text: "From the chamber dashboard you can add clients and create and track their returns. The Free plan includes the first 5 clients and first 5 returns (drafts); the Pro plan has no limit on clients or returns. See https://psr.bd/pricing for details.",
      },
    },
    {
      "@type": "Question",
      inLanguage: "bn",
      name: "psr.bd-তে ডেডলাইন ট্র্যাকিং কীভাবে কাজ করে?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "bn",
        text: "ফ্রি প্ল্যানে সাধারণ বার্ষিক ডেডলাইন ক্যালেন্ডার রয়েছে। Pro প্ল্যানে প্রতি-ক্লায়েন্ট ডেডলাইন ও মেয়াদোত্তীর্ণ অ্যালার্টসহ আরও বিস্তারিত ডেডলাইন ট্র্যাকিং পাওয়া যায়। বর্তমান প্ল্যানের বিস্তারিত https://psr.bd/pricing পেজে দেখুন।",
      },
    },
    {
      "@type": "Question",
      inLanguage: "en",
      name: "How does deadline tracking work on psr.bd?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "en",
        text: "The Free plan includes a general annual deadline calendar. The Pro plan adds per-client deadlines and expiry alerts for more detailed deadline tracking. See https://psr.bd/pricing for current plan details.",
      },
    },
    {
      "@type": "Question",
      inLanguage: "bn",
      name: "psr.bd-তে কী কী বিনামূল্যে ব্যবহার করা যায়?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "bn",
        text: "ল্যান্ডিং পেজের অডিট রিস্ক সিমুলেটর, ক্যালকুলেটর, ব্লগ, জ্ঞানভান্ডার ও চেকলিস্ট সবার জন্য ফ্রি। এছাড়া ফ্রি প্ল্যানে বেসিক ড্যাশবোর্ড, প্রথম ৫ জন ক্লায়েন্ট, প্রথম ৫টি ড্রাফট রিটার্ন এবং সাধারণ বার্ষিক ডেডলাইন ক্যালেন্ডার অন্তর্ভুক্ত।",
      },
    },
    {
      "@type": "Question",
      inLanguage: "en",
      name: "What can I use for free on psr.bd?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "en",
        text: "The landing-page audit risk simulator, calculators, blog, knowledge base and checklists are free for everyone. The Free plan also includes a basic dashboard, the first 5 clients, the first 5 draft returns, and a general annual deadline calendar.",
      },
    },
    {
      "@type": "Question",
      inLanguage: "bn",
      name: "ফ্রি ও Pro প্ল্যানের পার্থক্য কী এবং মূল্য কোথায় দেখব?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "bn",
        text: "ফ্রি প্ল্যানে ক্লায়েন্ট ও রিটার্নের সীমা রয়েছে (প্রথম ৫ জন ক্লায়েন্ট ও ৫টি ড্রাফট রিটার্ন)। Pro প্ল্যানে এই সীমা থাকে না এবং উন্নত অডিট ও ডেডলাইন টুল পাওয়া যায়। হালনাগাদ মূল্য ও প্ল্যানের বিস্তারিত জানতে https://psr.bd/pricing পেজটি দেখুন।",
      },
    },
    {
      "@type": "Question",
      inLanguage: "en",
      name: "What is the difference between the Free and Pro plans, and where can I see pricing?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "en",
        text: "The Free plan has limits on clients and returns (first 5 clients and 5 draft returns). The Pro plan removes those limits and adds advanced audit and deadline tools. For current pricing and plan details, see https://psr.bd/pricing.",
      },
    },
    {
      "@type": "Question",
      inLanguage: "bn",
      name: "psr.bd-র সাথে কীভাবে যোগাযোগ করব?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "bn",
        text: "ঠিকানা: ১১৪, আলকরণ, জিপিও, কোতোয়ালি, চট্টগ্রাম - ৪০০০, বাংলাদেশ। ফোন: +৮৮০১৫৭৮-৩৬৭৮০০। ওয়েবসাইট: https://psr.bd/",
      },
    },
    {
      "@type": "Question",
      inLanguage: "en",
      name: "How can I contact psr.bd?",
      acceptedAnswer: {
        "@type": "Answer",
        inLanguage: "en",
        text: "Address: 114, Alkaran, GPO, Kotowali, Chittagong, 4000. Phone: +8801578-367800. Website: https://psr.bd/",
      },
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bn">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        {/* GA: dataLayer/config immediate; gtag.js delayed until first interaction or idle (max ~3.5s) */}
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag("js", new Date()); gtag("config", "G-7R4Z3777T7"); (function(){var loaded=false;function load(){if(loaded)return;loaded=true;var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=G-7R4Z3777T7";document.head.appendChild(s);}["scroll","click","touchstart","keydown"].forEach(function(e){window.addEventListener(e,load,{once:true,passive:true});});if("requestIdleCallback" in window){requestIdleCallback(load,{timeout:3500});}else{setTimeout(load,3500);}})();`}
        </Script>
        <Script id="sw-register" strategy="afterInteractive">
          {`if ('serviceWorker' in navigator) { window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js')); }`}
        </Script>
      </head>
      <body className="bg-slate-50/70 text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-900">{children}<WhatsAppButton /><ChatAssistant /><CookieConsentBanner /></body>
    </html>
  );
}