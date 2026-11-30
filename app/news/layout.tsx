import { Metadata } from "next";
import { blogPosts } from "@/lib/newsData";

export const metadata: Metadata = {
  title: "News & Tyre Industry Articles | Automotive Insights Pakistan",
  description:
    "Stay updated with automotive news, tyre safety tips, motorsport achievements, and new tyre brand launches in Pakistan by J. Rashid & Sons.",
  keywords: [
    "tyre news Pakistan",
    "automotive news Pakistan",
    "tyre safety tips",
    "Yokohama motorsport news",
    "car maintenance guide Pakistan",
  ],
  alternates: {
    canonical: "https://jrashid.com.pk/news",
  },
  openGraph: {
    title: "News & Automotive Insights | J. Rashid & Sons Pakistan",
    description:
      "Read official updates, technical tyre articles, and maintenance guides from J. Rashid & Sons.",
    url: "https://jrashid.com.pk/news",
    siteName: "J. Rashid & Sons",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: blogPosts[0]?.image || "/images/hero-bg.jpg",
        alt: "J. Rashid & Sons Tyre News and Automotive Insights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "News & Automotive Insights | J. Rashid & Sons Pakistan",
    description:
      "Read official updates, technical tyre articles, and maintenance guides from J. Rashid & Sons.",
    images: [blogPosts[0]?.image || "/images/hero-bg.jpg"],
  },
};

const newsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": "https://jrashid.com.pk/news/#blog",
      url: "https://jrashid.com.pk/news",
      name: "J. Rashid & Sons News & Automotive Insights",
      description:
        "Tyre safety guides, motorsport highlights, and automotive updates in Pakistan.",
      publisher: { "@id": "https://jrashid.com.pk/#organization" },
      blogPost: blogPosts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        url: `https://jrashid.com.pk/news/${post.slug}`,
        image: `https://jrashid.com.pk${post.image}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://jrashid.com.pk",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "News & Insights",
          item: "https://jrashid.com.pk/news",
        },
      ],
    },
  ],
};

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(newsJsonLd) }}
      />
      {children}
    </>
  );
}
