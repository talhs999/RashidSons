import { Metadata } from "next";
import BrandCard from "@/components/BrandCard";
import { getBrands } from "@/lib/localDb";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Authorized Tyre Brands | Yokohama, Goodyear, Falken, Sunwide & Warrior Pakistan",
  description:
    "Explore Pakistan's leading official tyre brands imported by J. Rashid & Sons: Yokohama, Goodyear, Falken, Sunwide, Warrior, Atlas & Risen tyres. Premium Japanese and international performance.",
  keywords: [
    "tyre brands Pakistan",
    "Yokohama Pakistan",
    "Goodyear Pakistan",
    "Falken Pakistan",
    "Sunwide Pakistan",
    "Warrior tyres Pakistan",
    "Atlas tyre Pakistan",
    "Risen tyres Pakistan",
    "official tyre distributor Lahore",
  ],
  alternates: {
    canonical: "https://jrashid.com.pk/brands",
  },
  openGraph: {
    title: "Authorized Premium Tyre Brands | J. Rashid & Sons Pakistan",
    description:
      "Explore official imported tyre brands in Pakistan: Yokohama, Goodyear, Falken, Sunwide, Warrior, Atlas & Risen.",
    url: "https://jrashid.com.pk/brands",
    type: "website",
    images: [
      {
        url: "/images/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "J. Rashid & Sons Authorized Tyre Brands in Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Authorized Premium Tyre Brands | J. Rashid & Sons Pakistan",
    description:
      "Explore official imported tyre brands in Pakistan: Yokohama, Goodyear, Falken, Sunwide, Warrior, Atlas & Risen.",
    images: ["/images/hero-bg.jpg"],
  },
};

export default function BrandsPage() {
  const brands = getBrands();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://jrashid.com.pk/brands/#webpage",
        url: "https://jrashid.com.pk/brands",
        name: "Authorized Tyre Brands | J. Rashid & Sons Pakistan",
        description:
          "Official importer and distributor of Yokohama, Goodyear, Falken, Sunwide, Warrior, Atlas & Risen tyres in Pakistan.",
        isPartOf: { "@id": "https://jrashid.com.pk/#website" },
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
            name: "Brands",
            item: "https://jrashid.com.pk/brands",
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Authorized Tyre Brands",
        numberOfItems: brands.length,
        itemListElement: brands.map((brand: any, index: number) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Brand",
            name: brand.name,
            url: `https://jrashid.com.pk/brands/${brand.slug}`,
            description: brand.description,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Page header */}
      <section className="bg-brand-black pt-32 md:pt-40 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-6 relative z-10">
          <p className="text-xs text-brand-yellow uppercase tracking-[0.2em] font-semibold mb-3">
            Official Distributor
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Our Brands
          </h1>
          <p className="text-white/50 text-lg max-w-xl">
            Explore the world&apos;s finest tyre brands, all available through
            J. Rashid &amp; Sons. Each brand delivers excellence in its own
            class.
          </p>
        </div>
      </section>

      {/* Brands grid */}
      <section className="py-16 lg:py-20 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brands.map((brand: any, i: number) => (
              <BrandCard
                key={brand.slug}
                name={brand.name}
                slug={brand.slug}
                logo={brand.logo_url}
                description={brand.description}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
