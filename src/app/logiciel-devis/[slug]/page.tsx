import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPlatformSlugs, getPlatformBySlug } from "@/lib/platforms";
import { PlatformDetailClient } from "@/components/platform/platform-detail-client";

export async function generateStaticParams() {
  return getAllPlatformSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const platform = getPlatformBySlug(slug);

  if (!platform) {
    return {};
  }

  return {
    title: `${platform.name} — Avis, Tarifs et Test Complet 2026`,
    description: platform.description,
    openGraph: {
      title: `${platform.name} — Avis et Tarifs`,
      description: platform.description,
    },
  };
}

export default async function PlatformPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const platform = getPlatformBySlug(slug);

  if (!platform) {
    notFound();
  }

  return <PlatformDetailClient platform={platform} />;
}
