import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import {
  getBrandBySlug,
  getCategoryBySlug,
  getProductBySlug,
} from "@/lib/localDb";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string; categorySlug: string; productSlug: string }>;
}) {
  const { slug, categorySlug, productSlug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  const category = getCategoryBySlug(categorySlug, brand.id);

  if (!category || category.brand_id !== brand.id) {
    notFound();
  }

  const product = getProductBySlug(productSlug);

  if (!product || product.category_id !== category.id || product.brand_id !== brand.id) {
    notFound();
  }

  return (
    <ProductDetailClient
      brand={brand}
      category={category}
      product={product}
    />
  );
}
