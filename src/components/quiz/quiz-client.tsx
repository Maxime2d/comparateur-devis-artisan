"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { QuizAnswers, MetierType, CompanySizeType, DevisVolumeType, BudgetType, DigitalComfortType, Platform } from "@/types/platform";
import { getAllPlatforms } from "@/lib/platforms";
import { METIERS, COMPANY_SIZES, DEVIS_VOLUMES, BUDGETS, DIGITAL_COMFORT } from "@/lib/constants";
import {
  ChevronLeft,
  ChevronRight,
  Users,
  FileText,
  TrendingUp,
  DollarSign,
  Zap,
  Award,
  ArrowRight,
  Home,
} from "lucide-react";

type QuizStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

interface QuizResult {
  platform: Platform;
  compatibility: number;
  reasons: string[];
}

export default function QuizClient() {
  const [step, setStep] = useState<QuizStep>(1);
  const [answers, setAnswers] = useState<QuizAnswers>({
    metier: null,
    companySize: null,
    devisVolume: null,
    soustraitants: null,
    renovationTva: null,
    suiviRentabilite: null,
    budget: null,
    digitalComfort: null,
  });
  const [results, setResults] = useState<QuizResult[] | null>(null);

  const handleNext = () => {
    if (step === 8) {
      calculateResults();
    } else {
      setStep((prev) => (prev + 1) as QuizStep);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as QuizStep);
    }
  };

  const calculateResults = () => {
    const allPlatforms = getAllPlatforms();
    const scored: Array<{ platform: Platform; score: number; reasons: string[] }> = [];

    allPlatforms.forEach((platform) => {
      let score = 50; // Base score
      const reasons: string[] = [];

      // Métier matching
      if (answers.metier && platform.target.metiers.includes(answers.metier)) {
        score += 15;
        reasons.push("Adapté à votre métier");
      }

      // Company size matching
      if (answers.companySize && platform.target.companySize === answers.companySize) {
        score += 10;
        reasons.push("Adapté à votre taille d'entreprise");
      }

      // Devis volume - simplified check
      if (answers.devisVolume) {
        score += 5;
        reasons.push("Solution modulable");
      }

      // Suivi rentabilité
      if (answers.suiviRentabilite && platform.features.suiviRentabilite) {
        score += 8;
        reasons.push("Suivi rentabilité disponible");
      }

      // Budget constraint
      if (answers.budget) {
        const budgetMap: Record<Exclude<BudgetType, null>, number> = {
          "gratuit": 0,
          "<30": 25,
          "30-60": 50,
          ">60": 200,
        };
        const maxBudget = budgetMap[answers.budget];
        if (platform.pricing.startPrice <= maxBudget) {
          score += 12;
          reasons.push(`Conforme à votre budget (${maxBudget}€)`);
        }
      }

      // Digital comfort
      if (answers.digitalComfort) {
        if (answers.digitalComfort === "beginner" && platform.scores.usabilite >= 8.5) {
          score += 7;
          reasons.push("Interface intuitive");
        } else if (answers.digitalComfort === "intermediate" && platform.scores.usabilite >= 7.5) {
          score += 7;
          reasons.push("Interface bien équilibrée");
        } else if (answers.digitalComfort === "advanced") {
          score += 7;
          reasons.push("Fonctionnalités avancées");
        }
      }

      scored.push({
        platform,
        score: Math.min(100, score),
        reasons: reasons.slice(0, 3),
      });
    });

    const topResults = scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ platform, score, reasons }) => ({
        platform,
        compatibility: score,
        reasons,
      }));

    setResults(topResults);
  };

  const renderQuestion = () => {
    const progressPercent = (step / 8) * 100;

    return (
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="w-full"
      >
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-blue-600">Étape {step} sur 8</span>
            <span className="text-sm text-slate-500">{progressPercent.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        {step === 1 && (
          <div>
            <h2 className="text-2xl font-bold mb-2">Quel est votre corps de métier ?</h2>
            <p className="text-slate-600 mb-6">Sélectionnez celui qui correspond le mieux à votre activité</p>
            <div className="space-y-3">
              {Object.entries(METIERS).map(([key, { label }]) => (
                <button
                  key={key}
                  onClick={() => setAnswers({ ...answers, metier: key as MetierType })}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left font-medium ${
                    answers.metier === key
                      ? "border-blue-600 bg-blue-50 text-blue-900"
                      : "border-slate-200 hover:border-slate-300 text-slate-900"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl font-bold mb-2">Taille de votre entreprise</h2>
            <p className="text-slate-600 mb-6">Combien de salariés avez-vous actuellement ?</p>
            <div className="space-y-3">
              {Object.entries(COMPANY_SIZES).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setAnswers({ ...answers, companySize: key as CompanySizeType })}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left font-medium flex items-center gap-3 ${
                    answers.companySize === key
                      ? "border-blue-600 bg-blue-50 text-blue-900"
                      : "border-slate-200 hover:border-slate-300 text-slate-900"
                  }`}
                >
                  <Users className="w-5 h-5" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-2xl font-bold mb-2">Volume de devis mensuel</h2>
            <p className="text-slate-600 mb-6">Environ combien de devis établissez-vous par mois ?</p>
            <div className="space-y-3">
              {Object.entries(DEVIS_VOLUMES).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setAnswers({ ...answers, devisVolume: key as DevisVolumeType })}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left font-medium flex items-center gap-3 ${
                    answers.devisVolume === key
                      ? "border-blue-600 bg-blue-50 text-blue-900"
                      : "border-slate-200 hover:border-slate-300 text-slate-900"
                  }`}
                >
                  <FileText className="w-5 h-5" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-2xl font-bold mb-2">Travaillez-vous avec des sous-traitants ?</h2>
            <p className="text-slate-600 mb-6">Avez-vous besoin de gérer des sous-traitants ou partenaires ?</p>
            <div className="space-y-3">
              {[
                { key: true, label: "Oui, régulièrement" },
                { key: "sometimes", label: "Parfois" },
                { key: false, label: "Non, jamais" },
              ].map(({ key, label }) => (
                <button
                  key={String(key)}
                  onClick={() =>
                    setAnswers({
                      ...answers,
                      soustraitants: key === true ? true : key === false ? false : null,
                    })
                  }
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left font-medium flex items-center gap-3 ${
                    (key === true && answers.soustraitants === true) ||
                    (key === false && answers.soustraitants === false)
                      ? "border-blue-600 bg-blue-50 text-blue-900"
                      : "border-slate-200 hover:border-slate-300 text-slate-900"
                  }`}
                >
                  <Users className="w-5 h-5" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <h2 className="text-2xl font-bold mb-2">Rénovations avec TVA réduite</h2>
            <p className="text-slate-600 mb-6">Avez-vous besoin de gérer les attestations TVA réduite (rénovation) ?</p>
            <div className="space-y-3">
              {[
                { key: true, label: "Oui, souvent" },
                { key: "sometimes", label: "Parfois" },
                { key: false, label: "Non, travaux neufs" },
              ].map(({ key, label }) => (
                <button
                  key={String(key)}
                  onClick={() =>
                    setAnswers({
                      ...answers,
                      renovationTva: key === true ? true : key === false ? false : null,
                    })
                  }
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left font-medium flex items-center gap-3 ${
                    (key === true && answers.renovationTva === true) ||
                    (key === false && answers.renovationTva === false)
                      ? "border-blue-600 bg-blue-50 text-blue-900"
                      : "border-slate-200 hover:border-slate-300 text-slate-900"
                  }`}
                >
                  <Award className="w-5 h-5" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 6 && (
          <div>
            <h2 className="text-2xl font-bold mb-2">Suivi de rentabilité des chantiers</h2>
            <p className="text-slate-600 mb-6">Avez-vous besoin de suivre la rentabilité de vos chantiers ?</p>
            <div className="space-y-3">
              {[
                { key: true, label: "Oui, indispensable" },
                { key: "sometimes", label: "Nice-to-have" },
                { key: false, label: "Non, pas nécessaire" },
              ].map(({ key, label }) => (
                <button
                  key={String(key)}
                  onClick={() =>
                    setAnswers({
                      ...answers,
                      suiviRentabilite: key === true ? true : key === false ? false : null,
                    })
                  }
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left font-medium flex items-center gap-3 ${
                    (key === true && answers.suiviRentabilite === true) ||
                    (key === false && answers.suiviRentabilite === false)
                      ? "border-blue-600 bg-blue-50 text-blue-900"
                      : "border-slate-200 hover:border-slate-300 text-slate-900"
                  }`}
                >
                  <TrendingUp className="w-5 h-5" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 7 && (
          <div>
            <h2 className="text-2xl font-bold mb-2">Quel est votre budget mensuel ?</h2>
            <p className="text-slate-600 mb-6">Combien pouvez-vous investir mensuellement dans un logiciel ?</p>
            <div className="space-y-3">
              {Object.entries(BUDGETS).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setAnswers({ ...answers, budget: key as BudgetType })}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left font-medium flex items-center gap-3 ${
                    answers.budget === key
                      ? "border-blue-600 bg-blue-50 text-blue-900"
                      : "border-slate-200 hover:border-slate-300 text-slate-900"
                  }`}
                >
                  <DollarSign className="w-5 h-5" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 8 && (
          <div>
            <h2 className="text-2xl font-bold mb-2">Aisance numérique</h2>
            <p className="text-slate-600 mb-6">Quel est votre niveau de confort avec les outils informatiques ?</p>
            <div className="space-y-3">
              {Object.entries(DIGITAL_COMFORT).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setAnswers({ ...answers, digitalComfort: key as DigitalComfortType })}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left font-medium flex items-center gap-3 ${
                    answers.digitalComfort === key
                      ? "border-blue-600 bg-blue-50 text-blue-900"
                      : "border-slate-200 hover:border-slate-300 text-slate-900"
                  }`}
                >
                  <Zap className="w-5 h-5" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    );
  };

  if (results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8">
            <Home className="w-4 h-4" />
            Retour à l&apos;accueil
          </Link>

          <h1 className="text-4xl font-bold mb-2">Votre top 3 personnalisé</h1>
          <p className="text-slate-300 mb-12">Basé sur vos réponses aux 8 questions du quiz</p>

          <div className="space-y-6 mb-12">
            {results.map((result, index) => (
              <motion.div
                key={result.platform.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative bg-slate-800 border border-slate-700 rounded-xl p-6 overflow-hidden"
              >
                {/* Podium rank */}
                <div className="absolute top-0 right-0 bg-gradient-to-br from-yellow-400 to-yellow-600 text-slate-900 px-4 py-2 rounded-bl-lg font-bold text-xl">
                  #{index + 1}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">{result.platform.name}</h2>
                    <p className="text-slate-400 text-sm mb-4">{result.platform.description}</p>

                    <div className="inline-block px-3 py-1 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-200 text-sm font-medium">
                      Compatibilité: {result.compatibility}%
                    </div>
                  </div>

                  <div>
                    <div className="mb-4">
                      <p className="text-slate-400 text-sm mb-1">À partir de</p>
                      <p className="text-3xl font-bold text-blue-400">
                        {result.platform.pricing.startPrice === 0 ? "Gratuit" : `${result.platform.pricing.startPrice}€`}
                      </p>
                      <p className="text-slate-500 text-xs">/mois</p>
                    </div>

                    <div>
                      <p className="text-slate-400 text-sm mb-2">Pourquoi ce choix :</p>
                      <ul className="space-y-1">
                        {result.reasons.map((reason, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <span className="text-green-400 mt-1">✓</span>
                            <span className="text-slate-300">{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="text-slate-400 text-sm mb-2">Note globale</p>
                      <p className="text-4xl font-bold text-blue-400 mb-4">{result.platform.scores.overall}</p>
                      <p className="text-slate-500 text-xs">sur 100</p>
                    </div>

                    <Link
                      href={result.platform.affiliateLink || result.platform.website}
                      target="_blank"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors w-full"
                    >
                      Découvrir
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/comparateur" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors">
              Voir tous les logiciels du comparateur
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-700 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-blue-100 hover:text-white mb-8">
            <Home className="w-4 h-4" />
            Retour à l&apos;accueil
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-12">
          <AnimatePresence mode="wait">
            {renderQuestion()}
          </AnimatePresence>

          <div className="flex gap-4 mt-12">
            <button
              onClick={handlePrevious}
              disabled={step === 1}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                step === 1
                  ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                  : "bg-slate-200 text-slate-900 hover:bg-slate-300"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              Précédent
            </button>

            <button
              onClick={handleNext}
              disabled={
                (step === 1 && !answers.metier) ||
                (step === 2 && !answers.companySize) ||
                (step === 3 && !answers.devisVolume) ||
                (step === 4 && answers.soustraitants === null) ||
                (step === 5 && answers.renovationTva === null) ||
                (step === 6 && answers.suiviRentabilite === null) ||
                (step === 7 && !answers.budget) ||
                (step === 8 && !answers.digitalComfort)
              }
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all flex-1 ${
                (step === 1 && !answers.metier) ||
                (step === 2 && !answers.companySize) ||
                (step === 3 && !answers.devisVolume) ||
                (step === 4 && answers.soustraitants === null) ||
                (step === 5 && answers.renovationTva === null) ||
                (step === 6 && answers.suiviRentabilite === null) ||
                (step === 7 && !answers.budget) ||
                (step === 8 && !answers.digitalComfort)
                  ? "bg-blue-300 text-blue-100 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              {step === 8 ? (
                <>
                  Voir mes résultats
                  <ArrowRight className="w-5 h-5" />
                </>
              ) : (
                <>
                  Suivant
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}