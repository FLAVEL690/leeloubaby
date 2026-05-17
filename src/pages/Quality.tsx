import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, Info, HelpCircle, ChevronDown, Award, Flame, Heart } from 'lucide-react';

export default function Quality() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    { 
      q: "Combien de temps se conservent les petits pots ?", 
      a: "Nos petits pots frais se conservent 3 à 4 jours au réfrigérateur (+4°C), car ils ne contiennent absolument aucun agent conservateur ou sel de sodium ajouté. Il est conseillé de bien les refermer après ouverture." 
    },
    { 
      q: "Vos produits contiennent-ils des allergènes ?", 
      a: "La transparence est totale chez Leelou Baby Food. Nous indiquons avec la plus grande rigueur réglementaire la présence d'allergènes (poisson, arachide, gluten) en gras sur nos étiquettes. En cas d'antécédents d'allergie familiale, parlez-en à votre pédiatre traitant." 
    },
    { 
      q: "Puis-je congeler les purées et les bouillies ?", 
      a: "Absolument. Vous pouvez congeler nos purées le jour même de leur réception fraîche. Elles se conservent parfaitement jusqu'à 2 mois au congélateur (-18°C) sans altération de leurs qualités gustatives ou vitaminiques." 
    },
    {
      q: "Quel est l'intérêt de la cuisson vapeur douce ?",
      a: "Contrairement à la stérilisation industrielle à ultra-haute température qui détruit les vitamines hydrosolubles (comme la Vitamine C), notre cuisson vapeur douce préserve les structures moléculaires des nutriments et garantit un apport vitaminique optimal à votre bébé."
    }
  ];

  return (
    <div className="font-sans pb-24 bg-soft-bg">
      
      {/* Premium Header */}
      <section className="relative py-24 px-4 text-center overflow-hidden border-b border-gray-100 bg-gray-50">
        <img 
          src="https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=1600&auto=format&fit=crop"
          alt="Légumes de haute qualité"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25 select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pastel-green/95 via-pastel-green/85 to-soft-bg/95"></div>
        <div className="absolute top-0 left-1/3 w-80 h-80 rounded-full bg-pastel-yellow/30 blur-3xl -z-10 animate-float"></div>
        <div className="mx-auto max-w-3xl relative z-10 space-y-4">
          <span className="text-brand-green font-extrabold tracking-widest uppercase text-xs">
            Sécurité Alimentaire &amp; Nutrition
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
            Une charte de qualité scientifique sans aucun compromis
          </h1>
          <p className="text-lg text-green-800/90 max-w-xl mx-auto font-medium">
            Des contrôles rigoureux à chaque étape pour garantir la sérénité des parents et la santé des futurs adultes.
          </p>
        </div>
      </section>

      {/* Main Core Quality Standards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          
          {/* Quality Charter */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-pastel-green rounded-2xl">
                <ShieldCheck className="w-8 h-8 text-brand-green kids-wiggle" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-gray-900 leading-none">Notre Charte Qualité</h2>
                <p className="text-xs text-gray-500 font-bold mt-1">4 engagements inaliénables pour bébé</p>
              </div>
            </div>
            
            <ul className="space-y-6">
              {[
                { title: "Zéro Pesticides", desc: "Sélection d'ingrédients locaux issus de l'agriculture raisonnée sans intrants chimiques nocifs." },
                { title: "Vapeur Douce Brevetée", desc: "Technologie de cuisson lente à basse pression pour piéger les micronutriments et les minéraux essentiels." },
                { title: "Saveur Originelle", desc: "Zéro sel ajouté, aucun sucre ajouté, pas de colorant ni d'arôme artificiel. Bébé découvre le vrai goût du terroir." },
                { title: "Traçabilité Clinique", desc: "Contrôle strict des charges bactériologiques avant chaque départ en livraison fraîcheur." }
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start group">
                  <div className="p-1 bg-pastel-green rounded-lg shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-brand-green group-hover-kids-wiggle" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-600 mt-0.5 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Pediatric Advice cards */}
          <div className="bg-white p-8 sm:p-10 rounded-[3rem] border border-gray-100 premium-card-shadow space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-pastel-blue rounded-2xl">
                <Award className="w-8 h-8 text-brand-blue kids-bounce" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-gray-900 leading-none">Conseils Nutritionnels</h2>
                <p className="text-xs text-gray-500 font-bold mt-1">Élaborés par nos pédiatres partenaires</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { age: "4 à 6 mois", title: "L'Éveil Sensoriel", desc: "Début de la diversification. Proposer des textures extra-lisses à base d'un ingrédient unique pour déceler toute sensibilité." },
                { age: "6 à 8 mois", title: "L'Apprentissage des Goûts", desc: "Introduction des purées composées, des fruits mûrs et des protéines fines (poissons, volailles) mixées avec rigueur." },
                { age: "8 mois et +", title: "La Mastication Active", desc: "Transition douce vers des morceaux fondants. Association équilibrée de féculents, légumes verts et lipides sains." }
              ].map((adv, i) => (
                <div key={i} className="bg-gray-50/50 p-6 rounded-2xl border border-gray-100/60 kids-pop-hover hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-gray-900">{adv.title}</h4>
                    <span className="text-[10px] font-extrabold text-brand-blue bg-pastel-blue px-3 py-1 rounded-full uppercase tracking-wider">
                      {adv.age}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">{adv.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Laboratory Endorsement block */}
      <section className="bg-white py-24 border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-brand-green font-extrabold tracking-widest uppercase text-xs">
                Normes Technologiques
              </h2>
              <h3 className="text-3xl font-black text-gray-900 leading-tight">
                Conditionnement sous vide et contrôle de la chaîne du froid
              </h3>
              <p className="text-gray-600 font-medium text-sm sm:text-base leading-relaxed">
                Afin de garantir une conservation optimale de nos produits frais sans conservateurs artificiels, Leelou Baby Food utilise un protocole d'emballage sous vide hermétique breveté. 
              </p>
              <p className="text-gray-600 font-medium text-sm sm:text-base leading-relaxed">
                Chaque lot fait l'objet d'un suivi bactériologique strict et d'un acheminement exclusif sous température régulée (entre 0°C et +4°C) pour préserver l'intégralité des vitamines thermolabiles et garantir la sécurité microbiologique absolue pour le nourrisson.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {[
                { icon: Flame, title: "Pasteurisation douce", desc: "Préserve les ferments naturels sans surcuire." },
                { icon: ShieldCheck, title: "HACCP & ISO", desc: "Lignes de production nettoyées suivant les protocoles cliniques." },
                { icon: Award, title: "Approuvé par l'ANA", desc: "Recettes conformes aux guidelines de l'association de nutrition." },
                { icon: Heart, title: "Engagement Sans Additif", desc: "Zéro colorant, zéro liant chimique, zéro pesticide." }
              ].map((c, i) => (
                <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex flex-col justify-between space-y-2">
                  <c.icon className="w-6 h-6 text-brand-green" />
                  <h4 className="font-bold text-gray-900 text-sm leading-tight">{c.title}</h4>
                  <p className="text-[11px] text-gray-500 font-medium leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Interactive FAQ Section with React state accordion */}
      <section className="py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-3">
            <HelpCircle className="w-12 h-12 text-brand-green/30 mx-auto" />
            <h2 className="text-3xl font-black text-gray-900">Questions Fréquentes (FAQ)</h2>
            <div className="h-1 w-12 bg-brand-green mx-auto rounded-full mt-4"></div>
            <p className="text-sm text-gray-500 font-medium max-w-md mx-auto pt-2">
              Toutes les réponses pour aborder la diversification de votre enfant en toute sérénité.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div 
                  key={i} 
                  className="bg-white rounded-2xl border border-gray-100/80 premium-card-shadow overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(i)}
                    className="w-full flex items-center justify-between p-6 text-left font-bold text-gray-900 hover:text-brand-green transition-colors"
                  >
                    <span className="pr-4">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-brand-green' : ''
                    }`} />
                  </button>
                  
                  <div className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? 'max-h-60 border-t border-gray-50' : 'max-h-0'
                  }`}>
                    <p className="p-6 text-sm text-gray-600 leading-relaxed font-semibold">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
