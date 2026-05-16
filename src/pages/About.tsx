import { Target, Heart, ShieldCheck, Map } from 'lucide-react';

export default function About() {
  return (
    <div className="font-sans bg-soft-bg min-h-screen pb-20">
      {/* Header */}
      <section className="bg-pastel-blue py-20 px-4 text-center relative overflow-hidden">
        <div className="mx-auto max-w-3xl relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 text-balance">
            Notre Engagement pour la <span className="text-brand-blue">Santé</span> de Vos Enfants
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
            L'histoire d'une maman qui voulait le meilleur pour son bébé, devenue une mission pour tous les bébés du Cameroun.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=800&auto=format&fit=crop" 
              alt="Mère et enfant" 
              className="rounded-[2.5rem] shadow-xl rotate-1 hover:rotate-0 transition-transform duration-500 w-full"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold text-gray-900">Notre Histoire</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Fondée vers 2019/2020, Leelou Baby Food est née d'un constat simple : il était difficile de trouver des petits pots sains, sans conservateurs, et adaptés aux goûts locaux pour nos bébés au Cameroun.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nous avons donc commencé à préparer nos propres purées, en sélectionnant rigoureusement nos légumes et nos fruits chez les agriculteurs locaux. Face à l'engouement des autres mamans, l'aventure a grandi.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed font-semibold text-brand-green">
              Aujourd'hui, nous sommes fiers d'avoir accompagné la diversification alimentaire de plus de 40 000 bébés !
            </p>
          </div>
        </div>
      </section>

      {/* Values & Process */}
      <section className="bg-white py-20 border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900">Nos Valeurs & Notre Processus</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Map, title: "Impact Local", desc: "Soutien direct aux agriculteurs camerounais. Ingrédients cultivés près de chez nous." },
              { icon: ShieldCheck, title: "Transparence", desc: "Des recettes simples, des étiquettes claires. Vous savez exactement ce que mange votre bébé." },
              { icon: Heart, title: "Amour & Hygiène", desc: "Préparation artisanale dans le strict respect des normes d'hygiène alimentaire." },
              { icon: Target, title: "Nutrition Ciblée", desc: "Des recettes pensées pour combler les besoins nutritionnels de chaque étape de croissance." }
            ].map((v, i) => (
              <div key={i} className="bg-gray-50 p-8 rounded-3xl text-center hover:shadow-lg transition-shadow border border-gray-100">
                <v.icon className="w-10 h-10 text-brand-blue mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">{v.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
