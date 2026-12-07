import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "../../data";
import SiteShell from "../../SiteShell";
import ProductView from "../ProductView";

/* The whole page depends on one product URL, so there is no
   reusable app shell to prefetch: let this segment block. */

export const instant = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(decodeURIComponent(slug));

  if (!product) return { title: "المنتج غير موجود" };

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(decodeURIComponent(slug));

  if (!product) notFound();

  const sameCategory = products.filter(
    (item) => item.category === product.category && item.id !== product.id,
  );

  const fillers = products.filter(
    (item) =>
      item.category !== product.category &&
      item.id !== product.id &&
      item.id !== 22,
  );

  const related = [...sameCategory, ...fillers].slice(0, 4);

  return (
    <SiteShell>
      <ProductView product={product} related={related} />
    </SiteShell>
  );
}
