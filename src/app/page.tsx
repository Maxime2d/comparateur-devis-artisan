import { Metadata } from "next";
import Link from "next/link";
import { getTopPlatforms } from "@/lib/platforms";
import { SITE_URL } from "@/lib/constants";
import {
  HardHat,
  Calculator,
  Shield,
  Star,
  ChevronRight,
  Check,
  ArrowRight,
  Zap,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Comparatif Logiciels Devis & Facturation Artisans BTP 2026",
  description: "Comparez les 25 meilleurs logiciels de devis et facturation pour artisans et entreprises du BTP. Trouvez l'outil adapté à votre métier en 2 minutes.",
  alternates: { canonical: SITE_URL },
};

export default function HomePage() {
  const topPlatforms = getTopPlatforms(3);

  const trades = [
    { key: "plomberie-chauffage", label: "Plomberie & Chauffage" },
    { key: "electricite", label: "Électricité" },
    { key: "peinture", label: "Peinture" },
    { key: "maconnerie", label: "Maçonnerie" },
    { key: "menuiserie", label: "Menuiserie" },
    { key: "couverture", label: "Couverture" },
  ];

  return (
    <div className="w-full min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 border border-blue-400/30 rounded-full text-sm font-medium text-blue-200">
              <Star className="w-4 h-4" />
              Comparatif 2026 — 25 logiciels analysés
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center mb-6 leading-tight">
            Le meilleur logiciel de devis pour artisans et BTP
          </h1>
          
          <p className="text-xl sm:text-2xl text-slate-300 text-center mb-8 max-w-3xl mx-auto">
            Trouvez en 2 minutes l&apos;outil de devis et facturation qui s&apos;adapte parfaitement à votre métier, votre taille d&apos;entreprise et votre budget
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/quiz" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">
              Faire le quiz (2 min)
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/comparateur" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors">
              Voir le comparateur
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center pt-8 border-t border-slate-700">
            <div>
              <div className="text-3xl font-bold text-blue-400">25</div>
              <p className="text-slate-400">logiciels</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-400">10</div>
              <p className="text-slate-400">métiers couverts</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-400">100%</div>
              <p className="text-slate-400">indépendant</p>
            </div>
          </div>
        </div>
      </section>

      {/* Top 3 Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
            Les 3 meilleurs logiciels 2026
          </h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">
            Selon notre analyse indépendante basée sur 15 critères
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topPlatforms.map((platform, index) => (
              <div key={platform.id} className="relative bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
                {/* Rank Badge */}
                <div className="absolute top-0 right-0 bg-gradient-to-br from-blue-500 to-blue-600 text-white px-4 py-2 rounded-bl-lg font-bold text-lg">
                  #{index + 1}
                </div>
                
                <div className="p-6 pt-12">
                  <h3 className="text-2xl font-bold mb-2">{platform.name}</h3>
                  <p className="text-slate-600 text-sm mb-4">{platform.description}</p>
                  
                  {/* Score */}
                  <div className="mb-4 flex items-center gap-2">
                    <div className="text-3xl font-bold text-blue-600">{platform.scores.overall}</div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.round(platform.scores.overall / 20) ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`} />
                      ))}
                    </div>
                  </div>
                  
                  {/* Price */}
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-slate-600">À partir de</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {platform.pricing.startPrice === 0 ? "Gratuit" : `${platform.pricing.startPrice}€/mois`}
                    </p>
                  </div>
                  
                  {/* Features */}
                  <div className="mb-6 space-y-2">
                    {platform.features.suiviRentabilite && (
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-600" />
                        <span>Suivi rentabilité</span>
                      </div>
                    )}
                  </div>
                  
                  <Link href={platform.affiliateLink || platform.website} className="w-full inline-block text-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">
                    Découvrir
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
            Comment ça marche ?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold mb-2">Répondez au quiz</h3>
              <p className="text-slate-600">8 questions sur votre métier, votre structure et vos besoins (2 min)</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold mb-2">Comparez les logiciels</h3>
              <p className="text-slate-600">Découvrez votre top 3 personnalisé avec tous les détails et prix</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold mb-2">Testez gratuitement</h3>
              <p className="text-slate-600">Accédez aux versions de démonstration de vos logiciels préférés</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
            Pourquoi utiliser notre comparateur ?
          </h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">
            Un outil pensé pour les artisans et entreprises BTP
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <HardHat className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-lg font-bold mb-2">Spécialisé BTP</h3>
              <p className="text-slate-600 text-sm">Analyse focalisée sur les besoins réels des artisans</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <Shield className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-lg font-bold mb-2">100% indépendant</h3>
              <p className="text-slate-600 text-sm">Sans partenariat financier avec les éditeurs</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <Zap className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-lg font-bold mb-2">Quiz personnalisé</h3>
              <p className="text-slate-600 text-sm">Recommandations basées sur votre profil exact</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <Check className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-lg font-bold mb-2">Données vérifiées</h3>
              <p className="text-slate-600 text-sm">Mise à jour régulière des prix et fonctionnalités</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <Calculator className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-lg font-bold mb-2">Complètement gratuit</h3>
              <p className="text-slate-600 text-sm">Accès illimité à notre base et comparateur</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <Clock className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-lg font-bold mb-2">Mis à jour 2026</h3>
              <p className="text-slate-600 text-sm">Analyse récente de tous les outils du marché</p>
            </div>
          </div>
        </div>
      </section>

      {/* By Trade Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
            Trouvez l&apos;outil pour votre métier
          </h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">
            Sélectionnez votre domaine d&apos;activité pour voir les solutions recommandées
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trades.map((trade) => (
              <Link key={trade.key} href={`/comparateur?metier=${trade.key}`} className="p-4 border border-slate-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all group">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900 group-hover:text-blue-600">{trade.label}</span>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
            Questions fréquentes
          </h2>
          
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <h3 className="text-lg font-bold mb-2">Quel logiciel choisir pour un auto-entrepreneur ?</h3>
              <p className="text-slate-600">Pour un auto-entrepreneur, préférez les solutions gratuites ou très bon marché comme Devis Facile ou ArtisanMax. Elles proposent l&apos;essentiel (devis, facture) sans surcoûts inutiles.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <h3 className="text-lg font-bold mb-2">Est-ce que je dois payer pour accéder au comparateur ?</h3>
              <p className="text-slate-600">Non, le comparateur et le quiz sont totalement gratuits. Nous ne gagnons rien sur votre choix de logiciel. Notre analyse est indépendante.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <h3 className="text-lg font-bold mb-2">Comment sont choisis les logiciels du comparateur ?</h3>
              <p className="text-slate-600">Nous avons sélectionné 25 logiciels à partir de critères stricts : notoriété, avis clients, fonctionnalités BTP, et support français.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <h3 className="text-lg font-bold mb-2">Les recommandations du quiz sont-elles fiables ?</h3>
              <p className="text-slate-600">Le quiz analyse 8 paramètres importants et les compare avec 15 critères de chaque logiciel. Le classement reflète la meilleure correspondance avec vos besoins.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <h3 className="text-lg font-bold mb-2">Puis-je tester les logiciels avant d&apos;acheter ?</h3>
              <p className="text-slate-600">Oui, presque tous les logiciels du comparateur proposent une période d&apos;essai gratuite (généralement 14 ou 30 jours).</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <h3 className="text-lg font-bold mb-2">Combien coûte vraiment un logiciel de devis ?</h3>
              <p className="text-slate-600">Les prix varient de gratuit (versions allégées) à 200€+/mois pour les solutions les plus complètes. La plupart des artisans trouvent leur bonheur entre 0 et 60€/mois.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Trouvez votre logiciel en 2 minutes
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Répondez à notre quiz et découvrez votre top 3 personnalisé
          </p>
          <Link href="/quiz" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors">
            Commencer le quiz
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="mb-4">Comparateur de logiciels de devis et facturation pour artisans BTP</p>
          <p className="text-sm">© 2026 Comparateur Devis Artisan. Tous les droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}