import { notFound } from "next/navigation";
import CategoryProductsClient from "@/components/CategoryProductsClient";
import {
  getBrandBySlug,
  getCategoryBySlug,
  getProductsByCategoryId,
} from "@/lib/localDb";

export const dynamic = "force-dynamic";

export default async function CategoryProductsPage({
  params,
}: {
  params: Promise<{ slug: string; categorySlug: string }>;
}) {
  const { slug, categorySlug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  const category = getCategoryBySlug(categorySlug, brand.id);

  if (!category || category.brand_id !== brand.id) {
    notFound();
  }

  const categoryProducts = getProductsByCategoryId(category.id);

  return (
    <CategoryProductsClient
      brand={brand}
      category={category}
      categoryProducts={categoryProducts}
    />
  );
}
