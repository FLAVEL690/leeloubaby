import { Link } from 'react-router-dom';
import { Leaf, Heart, MapPin, Apple, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-pastel-orange py-20 sm:py-32">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 text-orange-200/50">
          <svg width="404" height="384" fill="none" viewBox="0 0 404 384"><defs><pattern id="d3eb07ae-5182-43e6-857d-35c643af9034" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><rect x="0" y="0" width="4" height="4" fill="currentColor"></rect></pattern></defs><rect width="404" height="384" fill="url(#d3eb07ae-5182-43e6-857d-35c643af9034)"></rect></svg>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left lg:flex lg:flex-col lg:justify-center">
              <div className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-800 mb-6 w-fit">
                <span className="flex items-center gap-1.5">
                  <Leaf className="w-4 h-4" /> 100% Naturel & Bio
                </span>
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl text-balance">
                Le Meilleur de la <span className="text-brand-green">Nature</span> pour Votre Bébé.
              </h1>
              <p className="mt-6 text-lg text-gray-600 sm:text-xl leading-relaxed">
                Des petits pots 100% naturels, préparés avec amour pour des bébés en pleine santé. Sans additifs, sans conservateurs, avec des ingrédients locaux du Cameroun.
              </p>
              <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center rounded-full border border-transparent bg-brand-orange px-8 py-3.5 text-base font-bold text-white shadow-sm hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-all"
                >
                  Découvrir Nos Produits
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center rounded-full border-2 border-brand-green px-8 py-3.5 text-base font-bold text-brand-green hover:bg-brand-green hover:text-white transition-all"
                >
                  Notre Histoire
                </Link>
              </div>
            </div>
            <div className="mt-16 sm:mt-24 lg:mt-0 lg:col-span-6 relative">
              <div className="bg-pastel-green/50 rounded-[3rem] absolute inset-0 transform rotate-3 scale-105"></div>
              <div className="bg-pastel-blue/30 rounded-[3rem] absolute inset-0 transform -rotate-3 scale-105"></div>
              <img
                src="https://i.pinimg.com/736x/09/7c/01/097c01c0c5bb8131ad5256635350e652.jpg"
                alt="Bébé heureux mangeant"
                className="relative rounded-[2.5rem] shadow-xl object-cover h-[500px] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-brand-green font-bold tracking-wide uppercase text-sm">Nos Engagements</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              De l'amour dans chaque cuillère
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              Nous sélectionnons rigoureusement nos ingrédients pour offrir à votre bébé une alimentation saine, équilibrée et savoureuse.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: Leaf,
                title: "100% Naturel",
                desc: "Aucun additif, aucun conservateur, pas de colorant. Que du bon, comme à la maison.",
                color: "bg-pastel-green",
                iconColor: "text-brand-green"
              },
              {
                icon: MapPin,
                title: "Produits Locaux",
                desc: "Nous soutenons les agriculteurs camerounais en privilégiant des ingrédients frais et locaux.",
                color: "bg-pastel-orange",
                iconColor: "text-brand-orange"
              },
              {
                icon: Heart,
                title: "Fait avec Amour",
                desc: "Chaque recette est élaborée pour éveiller les papilles de bébé tout en douceur.",
                color: "bg-pastel-blue",
                iconColor: "text-brand-blue"
              }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className={`p-4 rounded-2xl ${feature.color} mb-6`}>
                  <feature.icon className={`h-8 w-8 ${feature.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50 overflow-hidden relative">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-pastel-yellow/50 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-pastel-blue/50 blur-3xl"></div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-brand-orange font-bold tracking-wide uppercase text-sm mb-2">Nos Succès</h2>
              <h3 className="text-3xl font-extrabold text-gray-900 sm:text-4xl text-balance">Les préférés des petits gourmands</h3>
            </div>
            <Link to="/products" className="group mt-4 md:mt-0 flex items-center font-bold text-brand-green hover:text-green-700">
              Voir tout le catalogue <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Purée Douceur de Carotte", age: "Dès 6 mois", img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=600&auto=format&fit=crop", tag: "Légumes" },
              { name: "Délice Pomme Banane", age: "Dès 6 mois", img: "https://images.unsplash.com/photo-1541014741259-df5290ce508a?q=80&w=600&auto=format&fit=crop", tag: "Fruits" },
              { name: "Riz Cantonnais au Poisson", age: "Dès 8 mois", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600&auto=format&fit=crop", tag: "Plat Complet" },
              { name: "Bouillie Nutritive Maïs", age: "Dès 6 mois", img: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=600&auto=format&fit=crop", tag: "Bouillie" },
            ].map((product, i) => (
              <div key={i} className="group bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full">
                <div className="relative h-48 overflow-hidden">
                  <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-700 shadow-sm">
                    {product.tag}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-xs font-bold text-brand-green mb-2 tracking-wide uppercase">{product.age}</span>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">{product.name}</h4>
                  <div className="mt-auto pt-4 border-t border-gray-50">
                    <a 
                      href={`https://wa.me/237694342007?text=${encodeURIComponent(`Bonjour Leelou Baby Food, je souhaiterais commander le produit : ${product.name}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full font-bold text-brand-orange hover:text-orange-600 text-center block"
                    >
                      Commander
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="bg-brand-green py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-green-500/30">
            <div className="flex flex-col items-center justify-center">
              <span className="text-4xl md:text-5xl font-extrabold text-white mb-2">40k+</span>
              <span className="text-green-100 font-semibold text-sm md:text-base">Bébés nourris</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="text-4xl md:text-5xl font-extrabold text-white mb-2">100%</span>
              <span className="text-green-100 font-semibold text-sm md:text-base">Ingrédients naturels</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="text-4xl md:text-5xl font-extrabold text-white mb-2">2019</span>
              <span className="text-green-100 font-semibold text-sm md:text-base">Année de création</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="text-4xl md:text-5xl font-extrabold text-white mb-2">2</span>
              <span className="text-green-100 font-semibold text-sm md:text-base">Villes (Yaoundé, Douala)</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
