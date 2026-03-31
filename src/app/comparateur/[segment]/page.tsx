import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SEGMENTS, getPlatformsBySegment } from "@/lib/platforms";
import { Segment } from "@/types/platform";
import { ComparateurClient } from "@/components/comparateur/comparateur-client";

const segmentDescriptions: Record<Segment, { title: string; description: string }> = {
  "auto-entrepreneur": {
    title: "Meilleur logiciel de devis pour auto-entrepreneur",
    description:
      "Découvrez les meilleurs logiciels de devis adaptés aux auto-entrepreneurs du BTP. Solutions simples, abordables et efficaces pour gérer vos devis et factures.",
  },
  "artisan-solo": {
    title: "Logiciel de devis pour artisans indépendants",
    description:
      "Comparez les logiciels de devis spécialisés pour les artisans en solo. Trouvez la solution idéale pour votre petite structure avec un excellent rapport qualité-prix.",
  },
  "entreprise-btp": {
    title: "Logiciels de devis pour entreprises BTP",
    description:
      "Solutions complètes pour les entreprises du bâtiment et travaux publics. Gestion avancée de chantiers, équipes et sous-traitants.",
  },
  "bureau-etudes": {
    title: "Logiciels de devis pour bureaux d'études",
    description:
      "Logiciels spécialisés pour les bureaux d'études techniques. Gestion de projets complexes et suivi détaillé des études.",
  },
  "maitre-oeuvre": {
    title: "Logiciels de devis pour maîtres d'oeuvre",
    description:
      "Solutions dédiées aux maîtres d'oeuvre et gestionnaires de projets immobiliers. Coordination de multiples entreprises et suivi global.",
  },
};

export async function generateStaticParams() {
  return SEGMENTS.map((segment) => ({ segment }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ segment: string }>;
}): Promise<Metadata> {
  const { segment } = await params;

  const meta = segmentDescriptions[segment as Segment];
  if (!meta) return {};

  return {
    title: `${meta.title} | Comparateur Logiciels Devis BTP`,
    description: meta.description,
  };
}

export default async function SegmentPage({
  params,
}: {
  params: Promise<{ segment: string }>;
}) {
  const { segment } = await params;

  if (!SEGMENTS.includes(segment as Segment)) {
    notFound();
  }

  const meta = segmentDescriptions[segment as Segment];
  const platforms = getPlatformsBySegment(segment as Segment);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero banner */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">{meta.title}</h1>
          <p className="text-xl text-blue-100">{meta.description}</p>
        </div>
      </section>

      {/* Comparateur component */}
      <ComparateurClient platforms={platforms} />
    </div>
  );
}
