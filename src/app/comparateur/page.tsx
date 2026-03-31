import { Metadata } from "next";
import { getAllPlatforms } from "@/lib/platforms";
import { ComparateurClient } from "@/components/comparateur/comparateur-client";

export const metadata: Metadata = {
  title: "Comparateur Logiciels Devis Artisans BTP — Tableau Comparatif 2026",
  description: "Comparez les 25 meilleurs logiciels de devis et facturation pour artisans. Filtrez par métier, taille, budget et fonctionnalités.",
};

export default function ComparateurPage() {
  const platforms = getAllPlatforms();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero banner */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Comparateur de logiciels devis BTP</h1>
          <p className="text-xl text-blue-100">25 logiciels analysés et notés pour les artisans et entreprises du bâtiment</p>
        </div>
      </section>

      {/* Comparateur component */}
      <ComparateurClient platforms={platforms} />
    </div>
  );
}
