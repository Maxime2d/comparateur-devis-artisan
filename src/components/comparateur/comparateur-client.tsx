"use client";

import { useState, useMemo } from "react";
import { Platform, Segment, Metier } from "@/types/platform";
import { SEGMENTS, METIERS } from "@/lib/platforms";
import Link from "next/link";

interface ComparateurClientProps {
  platforms: Platform[];
}

export function ComparateurClient({ platforms }: ComparateurClientProps) {
  const [searchText, setSearchText] = useState("");
  const [selectedSegment, setSelectedSegment] = useState<Segment | "">();
  const [selectedMetier, setSelectedMetier] = useState<Metier | "">();
  const [maxPrice, setMaxPrice] = useState(500);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"score" | "price" | "name">("score");

  const toggleFeature = (feature: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature)
        ? prev.filter((f) => f !== feature)
        : [...prev, feature]
    );
  };

  const filteredPlatforms = useMemo(() => {
    const result = platforms.filter((p) => {
      // Text search
      if (
        searchText &&
        !p.name.toLowerCase().includes(searchText.toLowerCase())
      ) {
        return false;
      }

      // Segment filter
      if (
        selectedSegment &&
        !p.target.segments.includes(selectedSegment as Segment)
      ) {
        return false;
      }

      // Métier filter
      if (
        selectedMetier &&
        !p.target.metiers.includes(selectedMetier as Metier)
      ) {
        return false;
      }

      // Price filter
      if (p.pricing.startPrice > maxPrice) {
        return false;
      }

      // Features filter
      if (selectedFeatures.length > 0) {
        return selectedFeatures.every((f) => {
          const featureKey = f as keyof typeof p.features;
          return p.features[featureKey] === true;
        });
      }

      return true;
    });

    // Sort
    result.sort((a, b) => {
      if (sortBy === "score") {
        return b.scores.overall - a.scores.overall;
      } else if (sortBy === "price") {
        return a.pricing.startPrice - b.pricing.startPrice;
      } else {
        return a.name.localeCompare(b.name);
      }
    });

    return result;
  }, [platforms, searchText, selectedSegment, selectedMetier, maxPrice, selectedFeatures, sortBy]);

  const getScoreBgColor = (score: number) => {
    if (score >= 8) return "bg-green-100 text-green-800";
    if (score >= 6) return "bg-amber-100 text-amber-800";
    return "bg-red-100 text-red-800";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        {/* Search bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Rechercher un logiciel par nom..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {/* Segment Filter */}
          <div>
            <label className="block text-sm font-semibold mb-2">Profil</label>
            <select
              value={selectedSegment || ""}
              onChange={(e) => setSelectedSegment((e.target.value as Segment) || undefined)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Tous les profils</option>
              {SEGMENTS.map((seg) => (
                <option key={seg} value={seg}>
                  {seg
                    .split("-")
                    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                    .join(" ")}
                </option>
              ))}
            </select>
          </div>

          {/* Métier Filter */}
          <div>
            <label className="block text-sm font-semibold mb-2">Métier</label>
            <select
              value={selectedMetier || ""}
              onChange={(e) => setSelectedMetier((e.target.value as Metier) || undefined)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Tous les métiers</option>
              {METIERS.map((metier) => (
                <option key={metier} value={metier}>
                  {metier.charAt(0).toUpperCase() + metier.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Price Filter */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Budget max: {maxPrice}€/mois
            </label>
            <input
              type="range"
              min="0"
              max="500"
              step="10"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Sort */}
          <div>
            <label className="block text-sm font-semibold mb-2">Trier par</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "score" | "price" | "name")}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="score">Score (décroissant)</option>
              <option value="price">Prix (croissant)</option>
              <option value="name">Nom (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Features Checkboxes */}
        <div>
          <label className="block text-sm font-semibold mb-3">Fonctionnalités clés</label>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { key: "bibliothequeOuvrages", label: "Bibliothèque d'ouvrages" },
              { key: "devisMultiLots", label: "Devis multi-lots" },
              { key: "situationsChantier", label: "Situations de chantier" },
              { key: "appMobileTerrain", label: "App mobile terrain" },
              { key: "suiviRentabilite", label: "Suivi rentabilité" },
              { key: "signatureElectronique", label: "Signature électronique" },
            ].map(({ key, label }) => (
              <label key={key} className="flex items-center">
                <input
                  type="checkbox"
                  checked={selectedFeatures.includes(key)}
                  onChange={() => toggleFeature(key)}
                  className="rounded"
                />
                <span className="ml-2 text-sm">{label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Active filters pills */}
      {(searchText ||
        selectedSegment ||
        selectedMetier ||
        selectedFeatures.length > 0) && (
        <div className="mb-6 flex flex-wrap gap-2">
          {searchText && (
            <button
              onClick={() => setSearchText("")}
              className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
            >
              {searchText} <span>×</span>
            </button>
          )}
          {selectedSegment && (
            <button
              onClick={() => setSelectedSegment(undefined)}
              className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
            >
              {selectedSegment} <span>×</span>
            </button>
          )}
          {selectedMetier && (
            <button
              onClick={() => setSelectedMetier(undefined)}
              className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
            >
              {selectedMetier} <span>×</span>
            </button>
          )}
          {selectedFeatures.map((f) => (
            <button
              key={f}
              onClick={() => toggleFeature(f)}
              className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
            >
              {f} <span>×</span>
            </button>
          ))}
        </div>
      )}

      {/* Results count */}
      <div className="mb-6">
        <p className="text-lg font-semibold text-gray-700">
          {filteredPlatforms.length} logiciel{filteredPlatforms.length !== 1 ? "s" : ""} trouvé{filteredPlatforms.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Platform cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlatforms.map((platform) => (
          <div
            key={platform.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Logo area */}
            <div className="bg-gradient-to-r from-gray-100 to-gray-200 p-6 flex items-center justify-center">
              <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                {platform.name.charAt(0)}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Name and score */}
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-bold">{platform.name}</h3>
                <div
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${getScoreBgColor(
                    platform.scores.overall
                  )}`}
                >
                  {platform.scores.overall.toFixed(1)}/10
                </div>
              </div>

              {/* Price */}
              <p className="text-sm text-gray-600 mb-3">
                À partir de{" "}
                <span className="font-semibold text-lg">
                  {platform.pricing.startPrice}€
                </span>
                /mois
              </p>

              {/* Features checklist */}
              <div className="mb-4 text-sm">
                <p className="text-xs font-semibold text-gray-600 mb-2">Fonctionnalités</p>
                <div className="space-y-1">
                  {[
                    "bibliothequeOuvrages",
                    "devisMultiLots",
                    "situationsChantier",
                    "appMobileTerrain",
                    "suiviRentabilite",
                    "signatureElectronique",
                  ].map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center text-xs"
                    >
                      {platform.features[feature as keyof typeof platform.features] ? (
                        <span className="text-green-600 mr-2">✓</span>
                      ) : (
                        <span className="text-gray-300 mr-2">✗</span>
                      )}
                      <span className="text-gray-700">
                        {feature
                          .replace(/([A-Z])/g, " $1")
                          .toLowerCase()
                          .trim()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {platform.description}
              </p>

              {/* CTA Buttons */}
              <div className="flex gap-2">
                <Link
                  href={`/logiciel-devis/${platform.slug}`}
                  className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-100 text-center"
                >
                  Voir la fiche
                </Link>
                <a
                  href={platform.affiliateLink || platform.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 text-center"
                >
                  Visiter
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No results message */}
      {filteredPlatforms.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">Aucun logiciel ne correspond à vos critères.</p>
          <button
            onClick={() => {
              setSearchText("");
              setSelectedSegment(undefined);
              setSelectedMetier(undefined);
              setSelectedFeatures([]);
            }}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  );
}
