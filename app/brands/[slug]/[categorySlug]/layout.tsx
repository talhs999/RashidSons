import { Metadata } from "next";
import {
  getBrandBySlug,
  getCategoryBySlug,
  getProductsByCategoryId,
} from "@/lib/localDb";

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ slug: string; categorySlug: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; categorySlug: string }>;
}): Promise<Metadata> {
  const { slug, categorySlug } = await params;
  const brand = getBrandBySlug(slug);
  const category = brand ? getCategoryBySlug(categorySlug, brand.id) : null;

  if (!brand || !category) {
    return {
      title: "Category Not Found | J. Rashid & Sons",
      robots: { index: false, follow: false },
    };
  }

  const brandName = brand.name;
  const categoryName = category.name;
  const url = `https://jrashid.com.pk/brands/${slug}/${categorySlug}`;
  const ogImage =
    category.image_url || brand.banner_image || brand.logo_url || "/images/hero-bg.jpg";

  const title = `${brandName} ${categoryName} Tyres in Pakistan | Prices & Wholesale`;
  const description = `Shop authentic ${brandName} ${categoryName} tyres in Pakistan. Official warranty, high performance tread patterns, and nationwide dealer network via J. Rashid & Sons.`;

  return {
    title,
    description,
    keywords: [
      `${brandName} ${categoryName} tyres Pakistan`,
      `${brandName} ${categorySlug} tyres`,
      `${categoryName} tyre price Pakistan`,
      `${brandName} tyres Lahore`,
      `${brandName} tyres Karachi`,
      `${brandName} tyres Islamabad`,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "J. Rashid & Sons",
      locale: "en_PK",
      type: "website",
      images: [
        {
          url: ogImage,
          alt: `${brandName} ${categoryName} Tyres in Pakistan`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function CategoryLayout({ children, params }: LayoutProps) {
  const { slug, categorySlug } = await params;
  const brand = getBrandBySlug(slug);
  const category = brand ? getCategoryBySlug(categorySlug, brand.id) : null;
  const products = category ? getProductsByCategoryId(category.id) : [];

  const categoryUrl =
    brand && category
      ? `https://jrashid.com.pk/brands/${brand.slug}/${category.slug}`
      : "";

  const jsonLd =
    brand && category
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${categoryUrl}/#webpage`,
              url: categoryUrl,
              name: `${brand.name} ${category.name} Tyres in Pakistan`,
              description: `Explore ${products.length} authentic ${brand.name} ${category.name} tyres imported by J. Rashid & Sons in Pakistan.`,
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
                {
                  "@type": "ListItem",
                  position: 3,
                  name: brand.name,
                  item: `https://jrashid.com.pk/brands/${brand.slug}`,
                },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: category.name,
                  item: categoryUrl,
                },
              ],
            },
            ...(products.length > 0
              ? [
                  {
                    "@type": "ItemList",
                    name: `${brand.name} ${category.name} Tyres`,
                    numberOfItems: products.length,
                    itemListElement: products.map((p: any, idx: number) => ({
                      "@type": "ListItem",
                      position: idx + 1,
                      name: p.name,
                      url: `${categoryUrl}/${p.slug}`,
                    })),
                  },
                ]
              : []),
          ],
        }
      : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      {children}
    </>
  );
}
