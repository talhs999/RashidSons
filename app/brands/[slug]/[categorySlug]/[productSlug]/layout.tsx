import { Metadata } from "next";
import {
  getBrandBySlug,
  getCategoryBySlug,
  getProductBySlug,
} from "@/lib/localDb";

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ slug: string; categorySlug: string; productSlug: string }>;
}

function buildConciseDescription(
  rawDescription: string | undefined,
  productName: string,
  brandName: string
): string {
  const cleaned = (rawDescription || "")
    .split(/available sizes:/i)[0]
    .replace(/\s+/g, " ")
    .trim();

  const suffix = ` Official ${brandName} warranty & wholesale supply across Pakistan by J. Rashid & Sons.`;
  if (!cleaned) {
    return `${productName} genuine ${brandName} tyres in Pakistan.${suffix}`;
  }
  if (cleaned.length + suffix.length <= 160) {
    return `${cleaned}${suffix}`;
  }
  return cleaned.length > 157 ? `${cleaned.slice(0, 154)}...` : cleaned;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; categorySlug: string; productSlug: string }>;
}): Promise<Metadata> {
  const { slug, categorySlug, productSlug } = await params;
  const brand = getBrandBySlug(slug);
  const category = brand ? getCategoryBySlug(categorySlug, brand.id) : null;
  const product = getProductBySlug(productSlug);

  if (
    !brand ||
    !category ||
    !product ||
    product.brand_id !== brand.id ||
    product.category_id !== category.id
  ) {
    return {
      title: "Product Not Found | J. Rashid & Sons",
      robots: { index: false, follow: false },
    };
  }

  const brandName = brand.name;
  const categoryName = category.name;
  const url = `https://jrashid.com.pk/brands/${slug}/${categorySlug}/${productSlug}`;
  const title = `${product.name} - ${brandName} ${categoryName} Tyre in Pakistan`;
  const description = buildConciseDescription(
    product.description,
    product.name,
    brandName
  );
  const productImage =
    product.images?.[0] || brand.banner_image || brand.logo_url || "/images/hero-bg.jpg";

  return {
    title,
    description,
    keywords: [
      `${product.name} Pakistan`,
      `${product.name} price Pakistan`,
      `${brandName} ${product.name}`,
      `${product.name} Lahore`,
      `${product.name} Karachi`,
      `${categoryName} tyre Pakistan`,
      "official tyre importer Pakistan",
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
          url: productImage,
          alt: `${product.name} — ${brandName} Tyre in Pakistan`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [productImage],
    },
  };
}

export default async function ProductLayout({ children, params }: LayoutProps) {
  const { slug, categorySlug, productSlug } = await params;
  const brand = getBrandBySlug(slug);
  const category = brand ? getCategoryBySlug(categorySlug, brand.id) : null;
  const product = getProductBySlug(productSlug);

  const isValid =
    brand &&
    category &&
    product &&
    product.brand_id === brand.id &&
    product.category_id === category.id;

  const productUrl = `https://jrashid.com.pk/brands/${slug}/${categorySlug}/${productSlug}`;
  const productImage = product?.images?.[0]
    ? product.images[0].startsWith("http")
      ? product.images[0]
      : `https://jrashid.com.pk${product.images[0]}`
    : "https://jrashid.com.pk/images/logo.png";

  const availabilityUrl =
    product?.stock_status === "in_stock"
      ? "https://schema.org/InStock"
      : product?.stock_status === "on_order"
      ? "https://schema.org/PreOrder"
      : "https://schema.org/OutOfStock";

  const jsonLd = isValid
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Product",
            "@id": `${productUrl}/#product`,
            name: product.name,
            sku: product.slug,
            image: productImage,
            category: `${brand.name} ${category.name} Tyres`,
            description: (product.description || "")
              .split(/available sizes:/i)[0]
              .trim(),
            brand: {
              "@type": "Brand",
              name: brand.name,
            },
            ...(product.size
              ? {
                  additionalProperty: [
                    {
                      "@type": "PropertyValue",
                      name: "Tyre Size",
                      value: product.size,
                    },
                  ],
                }
              : {}),
            offers: {
              "@type": "Offer",
              url: productUrl,
              priceCurrency: "PKR",
              ...(typeof product.price === "number" && product.price > 0
                ? { price: product.price }
                : {}),
              itemCondition: "https://schema.org/NewCondition",
              availability: availabilityUrl,
              areaServed: {
                "@type": "Country",
                name: "Pakistan",
              },
              seller: {
                "@type": "Organization",
                name: "J. Rashid & Sons",
                url: "https://jrashid.com.pk",
              },
            },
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
                item: `https://jrashid.com.pk/brands/${brand.slug}/${category.slug}`,
              },
              {
                "@type": "ListItem",
                position: 5,
                name: product.name,
                item: productUrl,
              },
            ],
          },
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
