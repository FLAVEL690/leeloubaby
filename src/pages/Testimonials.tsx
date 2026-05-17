import { Star, ShieldCheck, Quote, MessageCircle } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Amina, maman de Léo (Yaoundé)",
      text: "Depuis que j'ai découvert Leelou Baby Food, je gagne un temps précieux tout en ayant la certitude absolue de la fraîcheur. Léo a dévoré la purée douceur de carotte dès la première cuillère ! La livraison à domicile à Yaoundé est irréprochable.",
      img: "https://images.unsplash.com/photo-1617331140180-e8262094733a?q=80&w=200&auto=format&fit=crop",
      rating: 5,
      date: "Il y a 2 semaines"
    },
    {
      name: "Patrick, papa de Chloé (Douala)",
      text: "Un service fantastique pour les parents actifs. Les ingrédients ont un vrai goût de potager, rien à voir avec les marques importées industrielles sans saveur. Le Pack Découverte a facilité le début de la diversification.",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
      rating: 5,
      date: "Il y a 1 mois"
    },
    {
      name: "Sylvie, maman de Nathan (Yaoundé)",
      text: "Mon bébé boudait les pots classiques du commerce. Avec Leelou Baby Food, les assiettes se vident comme par magie ! C'est frais, local et validé par notre pédiatre. Je recommande les yeux fermés.",
      img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop",
      rating: 5,
      date: "Il y a 3 jours"
    }
  ];

  const ratingBars = [
    { stars: 5, pct: "96%", count: "40,696" },
    { stars: 4, pct: "3.5%", count: "1,483" },
    { stars: 3, pct: "0.4%", count: "169" },
    { stars: 2, pct: "0.1%", count: "43" },
    { stars: 1, pct: "0%", count: "3" }
  ];

  return (
    <div className="font-sans pb-24 bg-soft-bg">
      
      {/* Cover Header */}
      <section className="relative py-24 px-4 text-center overflow-hidden border-b border-gray-100 bg-gray-50">
        <img 
          src="https://images.unsplash.com/photo-1536640712247-c5780d681c20?q=80&w=1600&auto=format&fit=crop"
          alt="Mère et bébé souriant"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25 select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pastel-orange/95 via-pastel-orange/85 to-soft-bg/95"></div>
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-pastel-yellow/30 rounded-full blur-3xl -z-10 animate-float"></div>
        <div className="mx-auto max-w-3xl relative z-10 space-y-4">
          <span className="text-brand-orange font-extrabold tracking-widest uppercase text-xs">
            Avis Clients &amp; Revue de Presse
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
            Pourquoi plus de 40 000 parents nous accordent leur confiance
          </h1>
          <p className="text-lg text-orange-950/80 max-w-xl mx-auto font-medium">
            Découvrez les retours authentiques des familles qui ont choisi le naturel local pour l'alimentation de leur nourrisson.
          </p>
        </div>
      </section>

      {/* Trust Scorecard and distribution grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-12 gap-8 items-center bg-white p-8 sm:p-12 rounded-[2.5rem] border border-gray-100 premium-card-shadow">
          
          {/* Main rating score card */}
          <div className="md:col-span-4 text-center space-y-3 md:border-r md:border-gray-100 md:pr-8">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-gray-400">
              Note Globale
            </h2>
            <div className="text-6xl font-black text-gray-900">4.9</div>
            <div className="flex justify-center text-yellow-400">
              {[1,2,3,4,5].map(s => <Star key={s} className="w-6 h-6 fill-current" />)}
            </div>
            <p className="text-xs font-bold text-gray-500">
              Basé sur 42,391 avis certifiés de parents au Cameroun.
            </p>
          </div>
          
          {/* Detailed distribution bars */}
          <div className="md:col-span-8 space-y-2.5">
            {ratingBars.map((bar, i) => (
              <div key={i} className="flex items-center gap-4 text-sm font-bold text-gray-600">
                <span className="w-12 text-right flex items-center justify-end gap-1 shrink-0">
                  {bar.stars} <Star className="w-3.5 h-3.5 fill-current text-yellow-400" />
                </span>
                <div className="flex-grow bg-gray-100 h-3 rounded-full overflow-hidden">
                  <div 
                    className="bg-brand-green h-full rounded-full transition-all duration-500"
                    style={{ width: bar.pct }}
                  ></div>
                </div>
                <span className="w-12 text-right text-xs text-gray-400 shrink-0">{bar.pct}</span>
                <span className="w-16 text-right text-xs text-gray-400 hidden sm:inline shrink-0">({bar.count})</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Revamped Testimonials Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div 
              key={i} 
              className="bg-white p-8 rounded-3xl border border-gray-100 premium-card-shadow premium-card-hover relative flex flex-col justify-between"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-gray-150/40 pointer-events-none" />
              
              <div className="space-y-4">
                <div className="flex text-yellow-400 gap-0.5">
                  {[1,2,3,4,5].map(star => (
                    <Star key={star} className="w-4.5 h-4.5 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 italic text-sm font-medium leading-relaxed">
                  "{t.text}"
                </p>
              </div>

              {/* Profile card footer */}
              <div className="flex items-center gap-3 mt-8 pt-4 border-t border-gray-50">
                <img 
                  src={t.img} 
                  alt={t.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-green/20" 
                />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm leading-tight">
                    {t.name}
                  </h4>
                  <div className="flex items-center gap-1 text-[10px] text-brand-green font-extrabold mt-0.5 uppercase tracking-wide">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Parent Vérifié</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* High-Fidelity Animated Media & Press Section */}
      <section className="bg-white py-24 border-y border-gray-100 mt-12">
        <div className="mx-auto max-w-5xl px-4 text-center space-y-12">
          
          <div className="space-y-2">
            <h2 className="text-brand-blue font-extrabold tracking-widest uppercase text-xs">
              Revue Institutionnelle
            </h2>
            <h3 className="text-3xl font-black text-gray-900">
              Ce que les médias en disent
            </h3>
            <div className="h-1 w-12 bg-brand-blue mx-auto rounded-full mt-4"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                press: "MAMAN MAGAZINE",
                quote: "Leelou Baby Food révolutionne le quotidien des mères au Cameroun en prouvant qu'il est possible d'offrir le meilleur du local sans aucun intrant industriel.",
                date: "Revue de Décembre"
              },
              {
                press: "INFO CAMEROUN",
                quote: "Un modèle d'agro-industrie vertueux en circuit court qui valorise magnifiquement l'agriculture équitable de nos provinces.",
                date: "Édition Spéciale Économie"
              },
              {
                press: "SANTÉ & NUTRITION",
                quote: "La rigueur hygiénique HACCP et la validation des dosages en oligo-éléments positionnent cette marque locale au niveau des exigences pédiatriques internationales.",
                date: "Chronique Santé"
              },
              {
                press: "LOCAL TV NEWS",
                quote: "Une aventure entrepreneuriale inspirante au service de la santé des générations futures du Cameroun.",
                date: "Reportage Diversification"
              }
            ].map((media, i) => (
              <div 
                key={i} 
                className="bg-gray-50/50 p-6 rounded-2xl border border-gray-100/60 text-left space-y-3 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-widest text-brand-blue">
                    {media.press}
                  </span>
                  <span className="text-[10px] text-gray-400 font-bold">
                    {media.date}
                  </span>
                </div>
                <p className="text-xs text-gray-600 italic leading-relaxed font-semibold">
                  "{media.quote}"
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
