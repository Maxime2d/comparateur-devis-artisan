"use client";

import { Platform } from "@/types/platform";
import Link from "next/link";
import { getAllPlatforms } from "@/lib/platforms";

interface PlatformDetailClientProps {
  platform: Platform;
}

export function PlatformDetailClient({ platform }: PlatformDetailClientProps) {
  const allPlatforms = getAllPlatforms();
  const alternatives = platform.alternatives
    .map((id) => allPlatforms.find((p) => p.id === id))
    .filter(Boolean) as Platform[];

  const getScoreBgColor = (score: number) => {
    if (score >= 8) return "bg-green-100 text-green-800";
    if (score >= 6) return "bg-amber-100 text-amber-800";
    return "bg-red-100 text-red-800";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-blue-600 hover:underline">Accueil</Link>
            <span className="text-gray-400">/</span>
            <Link href="/comparateur" className="text-blue-600 hover:underline">Comparateur</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-700">{platform.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-12">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 bg-blue-500 rounded-lg flex items-center justify-center text-white text-4xl font-bold">
                {platform.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">{platform.name}</h1>
                <p className="text-gray-600 mb-4">{platform.description}</p>
                <div className="flex items-center gap-4">
                  <div
                    className={`px-4 py-2 rounded-lg font-bold text-lg ${getScoreBgColor(
                      platform.scores.overall
                    )}`}
                  >
                    Note: {platform.scores.overall.toFixed(1)}/10
                  </div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600 mb-4">
                À partir de {platform.pricing.startPrice}€
              </div>
              <p className="text-gray-600 mb-4">par mois</p>
              <div className="flex flex-col gap-2">
                <a
                  href={platform.affiliateLink || platform.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 text-center"
                >
                  Accéder au site
                </a>
                <Link
                  href="/comparateur"
                  className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 text-center"
                >
                  Comparer
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Scores Overview */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Évaluation détaillée</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { label: "Devis & Chiffrage", score: platform.scores.devisChiffrage },
              { label: "Suivi Chantier", score: platform.scores.suiviChantier },
              { label: "Conformité & Légal", score: platform.scores.conformiteLegal },
              { label: "Outils numériques", score: platform.scores.outilsNumeriques },
              { label: "Support", score: platform.scores.support },
              { label: "Usabilité", score: platform.scores.usabilite },
            ].map(({ label, score }) => (
              <div key={label} className="flex flex-col">
                <p className="text-sm font-semibold text-gray-700 mb-2">{label}</p>
                <div className="bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className={`h-3 rounded-full ${score >= 8 ? "bg-green-500" : score >= 6 ? "bg-amber-500" : "bg-red-500"}`}
                    style={{ width: `${(score / 10) * 100}%` }}
                  ></div>
                </div>
                <p className="text-sm font-bold text-gray-800">{score.toFixed(1)}/10</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Fonctionnalités</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { category: "Devis & Chiffrage", features: ["bibliothequeOuvrages", "devisMultiLots", "signatureElectronique"] },
              { category: "Suivi Chantier", features: ["situationsChantier", "appMobileTerrain", "planification"] },
              { category: "Conformité & Légal", features: ["comptabilite", "facturation", "suiviRentabilite"] },
              { category: "Outils numériques", features: ["appMobileAdmin", "integrationCRM", "gestionStock"] },
            ].map(({ category, features }) => (
              <div key={category}>
                <h3 className="font-semibold text-lg mb-4">{category}</h3>
                <ul className="space-y-2">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm">
                      {platform.features[feature as keyof typeof platform.features] ? (
                        <span className="text-green-600 mr-3 font-bold">✓</span>
                      ) : (
                        <span className="text-gray-300 mr-3">✗</span>
                      )}
                      <span>
                        {feature
                          .replace(/([A-Z])/g, " $1")
                          .toLowerCase()
                          .charAt(0)
                          .toUpperCase() +
                          feature
                            .replace(/([A-Z])/g, " $1")
                            .toLowerCase()
                            .slice(1)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Pros & Cons */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-green-50 border border-green-200 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Avantages</h2>
            <ul className="space-y-3">
              {platform.pros.map((pro, idx) => (
                <li key={idx} className="flex items-start text-sm">
                  <span className="text-green-600 mr-3 font-bold">+</span>
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-red-800 mb-4">Inconvénients</h2>
            <ul className="space-y-3">
              {platform.cons.map((con, idx) => (
                <li key={idx} className="flex items-start text-sm">
                  <span className="text-red-600 mr-3 font-bold">−</span>
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Pricing */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Tarifs</h2>
          <div className="space-y-4">
            <p>
              <span className="font-semibold">Prix de départ:</span> {platform.pricing.startPrice}€ par mois
            </p>
            {platform.pricing.highPrice && (
              <p>
                <span className="font-semibold">Prix maximum:</span> {platform.pricing.highPrice}€ par mois
              </p>
            )}
            <p>
              <span className="font-semibold">Modèle:</span>{" "}
              {platform.pricing.pricingModel.charAt(0).toUpperCase() +
                platform.pricing.pricingModel.slice(1)}
            </p>
            <p>
              <span className="font-semibold">Facturation:</span>{" "}
              {platform.pricing.billingCycle === "mensuel" ? "Mensuelle" : "Annuelle"}
            </p>
          </div>
        </section>

        {/* Support */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Support</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: "Téléphone", available: platform.support.phone },
              { label: "Email", available: platform.support.email },
              { label: "Chat en direct", available: platform.support.chat },
              { label: "Documentation", available: platform.support.documentation },
              { label: "Formation", available: platform.support.training },
            ].map(({ label, available }) => (
              <div key={label} className="flex items-center">
                {available ? (
                  <span className="text-green-600 mr-2 font-bold">✓</span>
                ) : (
                  <span className="text-gray-300 mr-2">✗</span>
                )}
                <span className="text-sm">{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Questions fréquentes</h2>
          <div className="space-y-6">
            {platform.faqItems.map((item, idx) => (
              <div key={idx}>
                <h3 className="font-semibold text-lg mb-2">{item.question}</h3>
                <p className="text-gray-700">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Alternatives */}
        {alternatives.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Alternatives</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {alternatives.map((alt) => (
                <Link
                  key={alt.id}
                  href={`/logiciel-devis/${alt.slug}`}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold mb-3">
                    {alt.name.charAt(0)}
                  </div>
                  <h3 className="font-bold mb-2">{alt.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{alt.description}</p>
                  <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getScoreBgColor(alt.scores.overall)}`}>
                    {alt.scores.overall.toFixed(1)}/10
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Final CTA */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Prêt à essayer {platform.name}?</h2>
          <p className="text-xl mb-6 text-blue-100">
            Visitez le site officiel et commencez votre essai gratuit dès maintenant
          </p>
          <a
            href={platform.affiliateLink || platform.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-bold hover:bg-blue-50"
          >
            Accéder à {platform.name}
          </a>
        </section>
      </div>
    </div>
  );
}
