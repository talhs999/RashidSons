import { notFound } from "next/navigation";
import BrandDetailClient from "@/components/BrandDetailClient";
import {
  getBrandBySlug,
  getCategoriesByBrandId,
  getProductsByBrandId,
} from "@/lib/localDb";

export const dynamic = "force-dynamic";

export default async function BrandDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  const brandCategories = getCategoriesByBrandId(brand.id);
  const brandProducts = getProductsByBrandId(brand.id);

  return (
    <BrandDetailClient
      brand={brand}
      brandCategories={brandCategories}
      brandProducts={brandProducts}
    />
  );
}
