import { CheckCircle2, ShieldCheck, Info, HelpCircle } from 'lucide-react';

export default function Quality() {
  const faqs = [
    { q: "Combien de temps se conservent les petits pots ?", a: "Nos petits pots frais se conservent 3 à 4 jours au réfrigérateur (+4°C), car ils ne contiennent aucun conservateur." },
    { q: "Vos produits contiennent-ils des allergènes ?", a: "Nous indiquons clairement la présence d'allergènes (poisson, arachide) sur nos étiquettes. En cas de doute, consultez votre pédiatre." },
    { q: "Puis-je congeler les purées ?", a: "Oui, vous pouvez congeler nos purées le jour de la réception. Elles se conservent jusqu'à 2 mois au congélateur." }
  ];

  return (
    <div className="font-sans pb-20">
      <section className="bg-pastel-green py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-green mb-4">Qualité & Nutrition</h1>
        <p className="text-xl text-green-800 max-w-2xl mx-auto">
          Transparence totale et expertise nutritionnelle pour la sérénité des parents.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-16">
           <div>
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="w-8 h-8 text-brand-green" />
              <h2 className="text-3xl font-extrabold text-gray-900">Notre Charte Qualité</h2>
            </div>
            <ul className="space-y-6">
              {[
                "Sélection rigoureuse d'ingrédients locaux de saison, privilégiant l'agriculture sans pesticides.",
                "Cuisson à la vapeur douce pour préserver au maximum les vitamines et les minéraux.",
                "Zéro sel ajouté, zéro sucre ajouté dans nos purées. Le vrai goût des aliments.",
                "Contrôle strict de l'hygiène lors de la préparation et de la mise en pot."
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0 mt-1" />
                  <p className="text-gray-700 leading-relaxed text-lg">{item}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-pastel-blue p-10 rounded-[3rem]">
            <div className="flex items-center gap-3 mb-6">
              <Info className="w-8 h-8 text-brand-blue" />
              <h2 className="text-3xl font-extrabold text-gray-900">Conseils Nutritionnels</h2>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-bold text-gray-900 mb-2">4 à 6 mois : La Découverte</h3>
                <p className="text-gray-600">Introduction très progressive des légumes doux (carotte, courge). Un seul légume à la fois pour détecter les allergies.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-bold text-gray-900 mb-2">6 à 8 mois : Les Textures</h3>
                <p className="text-gray-600">On introduit les fruits, puis doucement les protéines (viande, poisson) mixées très finement.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-bold text-gray-900 mb-2">8 mois et + : Les Morceaux</h3>
                <p className="text-gray-600">Bébé découvre les petits morceaux fondants et les plats plus complets (féculents + légumes + protéines).</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20 border-t border-gray-100">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <HelpCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-3xl font-extrabold text-gray-900">Foire Aux Questions (FAQ)</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
