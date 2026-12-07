import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { menuCategories } from "../../data";
import SiteShell from "../../SiteShell";
import MenuPage from "../MenuPage";

const routes = menuCategories.filter((category) => category.key !== "all");

/* Category pages only differ by URL, so the segment may block. */

export const instant = false;

export function generateStaticParams() {
  return routes.map((category) => ({ category: category.key }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const match = routes.find((item) => item.key === category);

  if (!match) return { title: "المنيو" };

  return {
    title: match.label,
    description: `${match.label} من حلويات مؤنس — تشكيلة مصنوعة بعناية في قلب جرمانا.`,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const match = routes.find((item) => item.key === category);

  if (!match) notFound();

  return (
    <SiteShell>
      <MenuPage category={match.key} />
    </SiteShell>
  );
}
