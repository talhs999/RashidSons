import { MetadataRoute } from "next";
import { getBrands, getCategories, getProducts } from "@/lib/localDb";
import { blogPosts } from "@/lib/newsData";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://jrashid.com.pk";
  const now = new Date();

  const brands = getBrands();
  const categories = getCategories();
  const products = getProducts();

  // Static Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/brands`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/dealers`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/news`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/tires-101`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/tires-101/sizing-information`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/tires-101/selecting-the-right-tire`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms-of-use`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  // Dynamic Brand Pages: /brands/[slug]
  const brandRoutes: MetadataRoute.Sitemap = brands.map((brand: any) => ({
    url: `${baseUrl}/brands/${brand.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // Dynamic Category Pages: /brands/[slug]/[categorySlug]
  const categoryRoutes: MetadataRoute.Sitemap = categories
    .map((cat: any) => {
      const brand = brands.find((b: any) => b.id === cat.brand_id);
      if (!brand) return null;
      return {
        url: `${baseUrl}/brands/${brand.slug}/${cat.slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.85,
      };
    })
    .filter(Boolean) as MetadataRoute.Sitemap;

  // Dynamic Product Pages: /brands/[slug]/[categorySlug]/[productSlug]
  const productRoutes: MetadataRoute.Sitemap = products
    .map((product: any) => {
      const brand = brands.find((b: any) => b.id === product.brand_id);
      const category = categories.find((c: any) => c.id === product.category_id);
      if (!brand || !category) return null;
      return {
        url: `${baseUrl}/brands/${brand.slug}/${category.slug}/${product.slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      };
    })
    .filter(Boolean) as MetadataRoute.Sitemap;

  // Dynamic News/Blog Post Pages: /news/[slug]
  const newsRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/news/${post.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...brandRoutes,
    ...categoryRoutes,
    ...productRoutes,
    ...newsRoutes,
  ];
}
