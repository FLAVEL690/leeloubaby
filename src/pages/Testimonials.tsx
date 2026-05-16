import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Amina, maman de Léo",
      text: "Depuis que j'ai découvert Leelou Baby Food, je suis rassurée. Léo adore la purée de carotte, et moi je sais qu'il mange sainement. La livraison à Yaoundé est toujours ponctuelle !",
      img: "https://images.unsplash.com/photo-1617331140180-e8262094733a?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "Patrick, papa de Chloé",
      text: "Un vrai gain de temps pour les parents qui travaillent. La qualité est au rendez-vous, on sent vraiment le goût des vrais légumes. Mention spéciale pour le pack découverte.",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "Sylvie, maman de Nathan",
      text: "Mon bébé refusait les petits pots industriels. Avec Leelou, il finit ses assiettes ! C'est frais, c'est local, je recommande à 100%.",
      img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop"
    }
  ];

  return (
    <div className="font-sans pb-20">
      <section className="bg-pastel-orange py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-orange-900 mb-4">Ils Nous Font Confiance</h1>
        <p className="text-xl text-orange-800 max-w-2xl mx-auto">
          L'expérience Leelou Baby Food, racontée par vous.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="flex text-yellow-400 mb-6">
                {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-gray-700 italic mb-8 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-4 mt-auto">
                <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <span className="font-bold text-gray-900">{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-pastel-blue/30 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-10">Vu dans les Médias</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
             <div className="text-xl font-black text-gray-300">MAGAZINE S.</div>
             <div className="text-xl font-black text-gray-300">INFO CAMEROUN</div>
             <div className="text-xl font-black text-gray-300">MAMAN MAG</div>
             <div className="text-xl font-black text-gray-300">LOCAL TV</div>
          </div>
        </div>
      </section>
    </div>
  );
}
