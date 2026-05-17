import { Target, Heart, ShieldCheck, Map, Calendar, Award, Sparkles, Shield } from 'lucide-react';

export default function About() {
  const milestones = [
    {
      year: "2019",
      title: "La Naissance",
      desc: "Face à l'absence d'alternatives saines locales, une maman prépare avec passion les premières purées fraîches pour son propre bébé à Yaoundé."
    },
    {
      year: "2020",
      title: "L'Émergence d'une Mission",
      desc: "Lancement officiel de Leelou Baby Food. Les premiers paniers repas sont livrés à une dizaine de familles pionnières."
    },
    {
      year: "2022",
      title: "Rigueur & Certification",
      desc: "Aménagement d'une cuisine professionnelle aux normes de sécurité HACCP et établissement de partenariats directs avec des pédiatres."
    },
    {
      year: "2026",
      title: "Leader de Confiance",
      desc: "Plus de 40 000 petits gourmets accompagnés au quotidien dans les deux plus grandes métropoles du Cameroun."
    }
  ];

  return (
    <div className="font-sans bg-soft-bg min-h-screen pb-24">
      
      {/* High-End Luxury Header */}
      <section className="relative py-24 px-4 text-center overflow-hidden border-b border-gray-100 bg-gray-50">
        <img 
          src="https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?q=80&w=1600&auto=format&fit=crop"
          alt="Champs fertiles d'Afrique"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25 select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pastel-blue/95 via-pastel-blue/85 to-soft-bg/95"></div>
        <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full bg-pastel-green/30 blur-3xl -z-10 animate-float"></div>
        
        <div className="mx-auto max-w-4xl relative z-10 space-y-4">
          <span className="text-brand-blue font-extrabold tracking-widest uppercase text-xs">
            Notre Mission &amp; Notre Impact
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight text-balance">
            L'excellence nutritionnelle pour la <span className="text-gradient-blue font-extrabold">santé</span> de nos enfants.
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium leading-relaxed">
            Née de l'amour maternel, notre entreprise œuvre chaque jour pour que chaque bébé au Cameroun grandisse avec des fondations saines, naturelles et savoureuses.
          </p>
        </div>
      </section>

      {/* Corporate Timeline Block */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-brand-green font-extrabold tracking-widest uppercase text-xs">
            Notre Parcours
          </h2>
          <p className="text-3xl font-black text-gray-900">
            Une croissance guidée par la qualité
          </p>
          <div className="h-1 w-12 bg-brand-blue mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {milestones.map((m, i) => (
            <div 
              key={i} 
              className="bg-white p-8 rounded-3xl border border-gray-100/80 premium-card-shadow hover:border-brand-blue/30 transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="text-4xl font-black text-brand-blue/20 group-hover:text-brand-blue/90 transition-colors">
                  {m.year}
                </span>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-blue transition-colors">
                  {m.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed font-medium">
                  {m.desc}
                </p>
              </div>
              <div className="h-1.5 w-12 bg-brand-blue/10 group-hover:bg-brand-blue rounded-full mt-6 transition-colors"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Corporate Story Details */}
      <section className="bg-white py-24 border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-16 items-center">
            
            <div className="md:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-pastel-green rounded-[3rem] rotate-3 scale-102 -z-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=800&auto=format&fit=crop" 
                  alt="Mère nourrissant avec tendresse son enfant" 
                  className="rounded-[2.5rem] shadow-2xl border-4 border-white object-cover w-full h-[450px]"
                />
              </div>
            </div>

            <div className="md:col-span-7 space-y-6">
              <h2 className="text-brand-green font-extrabold tracking-widest uppercase text-xs">
                Une Ambition Souveraine
              </h2>
              <h3 className="text-3xl font-black text-gray-900 leading-tight">
                Pour une alimentation saine, locale et accessible à tous
              </h3>
              
              <div className="space-y-4 text-gray-600 font-medium text-sm sm:text-base leading-relaxed">
                <p>
                  À l'origine de Leelou Baby Food, il y a un constat sans appel : l'écrasante majorité de la nourriture infantile disponible dans le commerce est importée, dévitalisée par la pasteurisation à haute température, et bourrée de conservateurs ou de sucres superflus.
                </p>
                <p>
                  Nous croyons fermement que les sols fertiles du Cameroun offrent tout le nécessaire pour le développement harmonieux de nos enfants. En collaborant directement avec de petits producteurs engagés de Yaoundé et de Douala, nous élaborons des purées vivantes, colorées, pleines de nutriments naturels.
                </p>
                <p className="text-brand-green font-bold text-lg border-l-4 border-brand-green pl-4">
                  Aujourd'hui, Leelou Baby Food s'est structurée comme une entreprise agroalimentaire éthique, fière de valoriser la richesse agricole de notre pays.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Values & Corporate Governance */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <h2 className="text-brand-blue font-extrabold tracking-widest uppercase text-xs">
              Nos Piliers Fondamentaux
            </h2>
            <p className="text-3xl font-black text-gray-900">
              Des valeurs qui guident chacune de nos décisions
            </p>
            <div className="h-1 w-12 bg-brand-blue mx-auto rounded-full mt-4"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Map, title: "Souveraineté Locale", desc: "Soutien et autonomisation des micro-fermes camerounaises pour des ingrédients ultra-frais récoltés à maturité." },
              { icon: ShieldCheck, title: "Transparence Totale", desc: "Zéro ingrédient caché. Les parents savent précisément la teneur nutritionnelle et l'origine de chaque aliment." },
              { icon: Heart, title: "Amour & Sécurité", desc: "Des protocoles d'hygiène de classe mondiale pour une sérénité absolue et une fraîcheur inégalée." },
              { icon: Target, title: "Haute Diversification", desc: "Des saveurs variées étudiées avec soin pour prévenir la néophobie alimentaire et éveiller les papilles." }
            ].map((v, i) => (
              <div 
                key={i} 
                className="bg-white p-8 rounded-3xl border border-gray-100/80 text-center space-y-4 premium-card-shadow premium-card-hover"
              >
                <div className="p-3 bg-pastel-blue rounded-2xl w-fit mx-auto">
                  <v.icon className="w-8 h-8 text-brand-blue" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{v.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed font-semibold">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
