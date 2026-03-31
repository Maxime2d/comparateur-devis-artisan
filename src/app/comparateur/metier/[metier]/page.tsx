import { Metadata } from "next";
import { notFound } from "next/navigation";
import { METIERS, getPlatformsByMetier } from "@/lib/platforms";
import { Metier } from "@/types/platform";
import { ComparateurClient } from "@/components/comparateur/comparateur-client";

const metierDescriptions: Record<
  Metier,
  { title: string; description: string }
> = {
  plombier: {
    title: "Meilleur logiciel de devis pour plombiers",
    description:
      "Comparez les meilleurs logiciels de devis spécialisés pour les plombiers. Gestion de chantiers, devis multi-lots et suivi de rentabilité.",
  },
  electricien: {
    title: "Logiciels de devis pour électriciens",
    description:
      "Solutions dédiées aux électriciens pour générer des devis professionnels, gérer les chantiers et assurer la conformité légale.",
  },
  peintre: {
    title: "Logiciels de devis pour peintres",
    description:
      "Logiciels adaptés à l'activité de peinture : devis rapides, gestion de chantiers et suivi de rentabilité par projet.",
  },
  macon: {
    title: "Logiciels de devis pour maçons",
    description:
      "Solutions pour les maçons et gros oeuvre. Gestion de chantiers complexes, situations de chantier et suivi détaillé.",
  },
  menuisier: {
    title: "Logiciels de devis pour menuisiers",
    description:
      "Logiciels spécialisés pour les menuisiers et charpentiers. Gestion de projets, calculs de prix et situations de chantier.",
  },
  couvreur: {
    title: "Logiciels de devis pour couvreurs",
    description:
      "Solutions pour les couvreurs et charpentiers-couvreurs. Gestion de chantiers en hauteur et suivi de rentabilité.",
  },
  carreleur: {
    title: "Logiciels de devis pour carreleurs",
    description:
      "Logiciels dédiés aux carreleurs pour devis précis, gestion de chantiers et suivi de rentabilité des projets.",
  },
  paysagiste: {
    title: "Logiciels de devis pour paysagistes",
    description:
      "Solutions pour les paysagistes et espaces verts. Gestion de multiples chantiers et suivi de la main-d'oeuvre.",
  },
};

export async function generateStaticParams() {
  return METIERS.map((metier) => ({ metier }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ metier: string }>;
}): Promise<Metadata> {
  const { metier } = await params;

  const meta = metierDescriptions[metier as Metier];
  if (!meta) return {};

  return {
    title: `${meta.title} | Comparateur Logiciels Devis BTP`,
    description: meta.description,
  };
}

export default async function MetierPage({
  params,
}: {
  params: Promise<{ metier: string }>;
}) {
  const { metier } = await params;

  if (!METIERS.includes(metier as Metier)) {
    notFound();
  }

  const meta = metierDescriptions[metier as Metier];
  const platforms = getPlatformsByMetier(metier as Metier);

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
