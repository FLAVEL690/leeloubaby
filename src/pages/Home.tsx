import { Link } from 'react-router-dom';
import { Leaf, Heart, MapPin, Apple, ShieldCheck, ArrowRight, Star, Sparkles, Award, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="font-sans overflow-hidden">
      {/* Spectacular Hero Section */}
      <section className="relative bg-gradient-to-br from-pastel-orange via-white to-pastel-green/40 py-24 sm:py-32 border-b border-gray-100/50">
        {/* Floating background decorative blobs */}
        <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-pastel-yellow/60 blur-3xl opacity-70 -z-10 animate-float"></div>
        <div className="absolute bottom-1/10 right-10 w-96 h-96 rounded-full bg-pastel-blue/40 blur-3xl opacity-70 -z-10 animate-float-slow"></div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            
            {/* Left Content */}
            <div className="text-center lg:text-left lg:col-span-6 space-y-6">
              
              {/* Premium Label Tag */}
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-100 px-4 py-1.5 text-xs font-bold text-brand-green tracking-wide uppercase animate-pulse-subtle">
                <Leaf className="w-4 h-4 text-brand-green" />
                <span>Leader de l'Alimentation Infantile Naturelle au Cameroun</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-none text-balance">
                Le meilleur de la <span className="text-gradient-green font-extrabold">Nature</span> pour votre bébé.
              </h1>
              
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Des petits pots &amp; bouillies 100% naturels préparés avec amour au Cameroun. Sans conservateurs, sans sel ni sucre ajoutés, élaborés avec des ingrédients frais du terroir pour la santé de vos petits.
              </p>
              
              {/* CTAs */}
              <div className="pt-4 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center rounded-full bg-brand-orange text-white px-8 py-4 text-base font-bold hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/20 transition-all premium-card-shadow group active:scale-95 kids-pop-hover"
                >
                  Découvrir Notre Gamme
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center rounded-full border-2 border-brand-green text-brand-green px-8 py-4 text-base font-bold hover:bg-brand-green hover:text-white transition-all hover:shadow-lg hover:shadow-emerald-600/10 active:scale-95 kids-pop-hover-reverse"
                >
                  Notre Histoire
                </Link>
              </div>

              {/* Review highlight */}
              <div className="pt-6 border-t border-gray-100/80 flex items-center justify-center lg:justify-start gap-3">
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-bold text-gray-600">
                  Noté 4.9/5 par plus de 40 000 mamans
                </span>
              </div>
            </div>
            
            {/* Right Graphics */}
            <div className="mt-16 lg:mt-0 lg:col-span-6 relative flex justify-center">
              <div className="relative w-full max-w-md sm:max-w-lg">
                {/* Visual backdrops */}
                <div className="absolute inset-0 bg-pastel-green/60 rounded-[3rem] rotate-3 scale-105 -z-10 animate-pulse-subtle"></div>
                <div className="absolute inset-0 bg-pastel-orange/50 rounded-[3rem] -rotate-3 scale-102 -z-10"></div>
                
                {/* Main Image */}
                <img
                  src="https://i.pinimg.com/736x/09/7c/01/097c01c0c5bb8131ad5256635350e652.jpg"
                  alt="Bébé heureux mangeant sainement"
                  className="rounded-[2.5rem] shadow-2xl object-cover h-[480px] w-full border-4 border-white"
                />

                {/* Floating Glassmorphism Badges */}
                <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-md p-4 rounded-3xl shadow-2xl border border-gray-100 flex items-center gap-3 animate-float max-w-xs">
                  <div className="p-3 bg-pastel-green rounded-2xl">
                    <Sparkles className="w-6 h-6 text-brand-green kids-spin-slow" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-gray-900 leading-none">100% Naturel</h4>
                    <p className="text-xs text-gray-500 font-bold mt-1">Sans additif ni conservateur</p>
                  </div>
                </div>

                <div className="absolute -top-6 -right-6 bg-white/90 backdrop-blur-md p-4 rounded-3xl shadow-2xl border border-gray-100 flex items-center gap-3 animate-float-slow max-w-xs">
                  <div className="p-3 bg-pastel-orange rounded-2xl">
                    <Award className="w-6 h-6 text-brand-orange kids-wiggle" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-gray-900 leading-none">Qualité Supérieure</h4>
                    <p className="text-xs text-gray-500 font-bold mt-1">Contrôlé par des nutritionnistes</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Commitments Section (Nos Engagements) */}
      <section className="py-24 bg-white relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-3">
            <h2 className="text-brand-green font-extrabold tracking-widest uppercase text-xs">
              Nos Engagements d'Excellence
            </h2>
            <p className="text-3xl sm:text-4xl font-black tracking-tight text-gray-900 leading-tight">
              De l'amour et de la rigueur dans chaque cuillère
            </p>
            <div className="h-1 w-20 bg-brand-orange mx-auto rounded-full mt-4"></div>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto pt-2">
              Nous sélectionnons avec la plus grande exigence nos ingrédients locaux pour offrir à votre enfant un éveil au goût sûr et sain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Leaf,
                title: "Zéro Compromis Chimique",
                desc: "Aucun pesticide, aucun additif, zéro sel ou sucre ajouté. Uniquement des nutriments purs et naturels.",
                color: "bg-pastel-green",
                iconColor: "text-brand-green"
              },
              {
                icon: MapPin,
                title: "Filière Courte Directe",
                desc: "Nous soutenons les coopératives agricoles du Cameroun pour garantir la fraîcheur maximale des récoltes locales.",
                color: "bg-pastel-orange",
                iconColor: "text-brand-orange"
              },
              {
                icon: Heart,
                title: "Rigueur Scientifique",
                desc: "Des recettes élaborées en collaboration avec des pédiatres et nutritionnistes pour respecter la croissance de bébé.",
                color: "bg-pastel-blue",
                iconColor: "text-brand-blue"
              }
            ].map((feature, i) => (
              <div 
                key={i} 
                className="group p-8 rounded-[2rem] bg-gray-50/70 border border-gray-100/80 premium-card-shadow kids-pop-hover text-center space-y-4"
              >
                <div className={`p-4 rounded-2xl ${feature.color} w-fit mx-auto group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`h-8 w-8 ${feature.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Feature Catalog (Featured Products) */}
      <section className="py-24 bg-gray-50/80 relative">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-pastel-yellow/30 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-pastel-blue/30 blur-3xl"></div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl space-y-2 text-center md:text-left">
              <h2 className="text-brand-orange font-extrabold tracking-widest uppercase text-xs">
                Nos Succès Vedettes
              </h2>
              <h3 className="text-3xl font-black text-gray-900 sm:text-4xl text-balance">
                Les préférés de nos petits gourmets
              </h3>
            </div>
            <Link 
              to="/products" 
              className="group flex items-center font-bold text-brand-green hover:text-emerald-700 transition-colors shrink-0"
            >
              Voir le catalogue complet 
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Purée Douceur de Carotte", age: "Dès 6 mois", img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=600&auto=format&fit=crop", tag: "Légumes", price: 1500 },
              { name: "Délice Pomme Banane", age: "Dès 6 mois", img: "https://i.pinimg.com/736x/e0/02/50/e0025097316965cf0e18be4f0e02662b.jpg", tag: "Fruits", price: 1500 },
              { name: "Riz Cantonnais au Poisson", age: "Dès 8 mois", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600&auto=format&fit=crop", tag: "Plat Complet", price: 2000 },
              { name: "Bouillie Nutritive Maïs", age: "Dès 6 mois", img: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=600&auto=format&fit=crop", tag: "Bouillie", price: 1200 },
            ].map((product, i) => (
              <div 
                key={i} 
                className={`group bg-white rounded-3xl overflow-hidden border border-gray-100 premium-card-shadow ${
                  i % 2 === 0 ? 'kids-pop-hover' : 'kids-pop-hover-reverse'
                } flex flex-col h-full`}
              >
                {/* Media area */}
                <div className="relative h-52 overflow-hidden bg-gray-100">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] font-black text-gray-700 uppercase tracking-wider shadow-sm">
                    {product.tag}
                  </span>
                </div>
                
                {/* Info area */}
                <div className="p-6 flex flex-col flex-grow space-y-3">
                  <span className="text-[10px] font-extrabold text-brand-green tracking-wider uppercase">
                    {product.age}
                  </span>
                  <h4 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-brand-green transition-colors">
                    {product.name}
                  </h4>
                  
                  {/* Action link */}
                  <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                    <span className="font-extrabold text-gray-900">{product.price} FCFA</span>
                    <a 
                      href={`https://wa.me/237694342007?text=${encodeURIComponent(`Bonjour Leelou Baby Food, je souhaiterais commander le produit vedette : ${product.name}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-brand-orange/10 hover:bg-brand-orange text-brand-orange hover:text-white px-4 py-2 rounded-xl text-xs font-bold transition-all"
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

      {/* WHY CHOOSE US (Enterprise Quality and Sourcing block) */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Visual block */}
            <div className="lg:col-span-5 relative flex justify-center order-last lg:order-first">
              <div className="relative w-full max-w-sm sm:max-w-md">
                <div className="absolute inset-0 bg-pastel-yellow rounded-[3rem] rotate-6 scale-102 -z-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=800&auto=format&fit=crop"
                  alt="Préparation saine et contrôlée" 
                  className="rounded-[2.5rem] shadow-2xl object-cover h-[450px] w-full border-4 border-white"
                />
                
                {/* Tiny badge */}
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-3xl shadow-xl border border-gray-100 flex items-center gap-3">
                  <ShieldCheck className="w-10 h-10 text-brand-green shrink-0" />
                  <div>
                    <h4 className="text-xs font-black text-gray-500 uppercase tracking-wider">HACCP</h4>
                    <p className="text-sm font-bold text-gray-900 leading-tight">Sécurité alimentaire maximale</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content block */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-brand-green font-extrabold tracking-widest uppercase text-xs">
                Pourquoi Nous Choisir ?
              </h2>
              <h3 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight">
                La référence de confiance pour la diversification alimentaire
              </h3>
              <p className="text-gray-600 font-medium">
                À chaque étape, nous plaçons la santé, la nutrition et le développement cognitif de votre bébé au cœur de notre processus de production.
              </p>
              
              {/* Features list */}
              <div className="space-y-4 pt-2">
                {[
                  { title: "Cuisson Vapeur Douce", desc: "Notre technologie préserve l'intégralité des micronutriments, fibres solubles et vitamines essentielles." },
                  { title: "Validation Pédiatrique", desc: "Chaque association de saveurs est équilibrée pour éviter le surpoids et favoriser le développement." },
                  { title: "Production Éco-Responsable", desc: "Nous limitons l'empreinte carbone en produisant directement au Cameroun et en utilisant des emballages recyclables." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="p-1.5 bg-pastel-green rounded-xl h-fit shrink-0">
                      <ShieldCheck className="w-5 h-5 text-brand-green" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Elevated Stats / Impact Section */}
      <section className="bg-[#0c5940] py-20 relative overflow-hidden text-white">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '28px 28px' }}></div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <h3 className="text-brand-orange font-extrabold tracking-widest uppercase text-xs">
              Notre Impact en Chiffres
            </h3>
            <p className="text-2xl sm:text-3xl font-black">
              Une croissance soutenue par la confiance des familles
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, num: "40,000+", desc: "Bébés nourris & accompagnés" },
              { icon: Leaf, num: "100%", desc: "Ingrédients d'origine naturelle" },
              { icon: Award, num: "2019", desc: "Année de fondation historique" },
              { icon: MapPin, num: "2 Villes", desc: "Yaoundé & Douala (Cameroun)" }
            ].map((stat, i) => (
              <div 
                key={i} 
                className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 text-center space-y-2 flex flex-col items-center justify-center hover:bg-white/15 transition-all duration-300"
              >
                <stat.icon className="w-8 h-8 text-brand-orange mb-2" />
                <span className="text-3xl sm:text-4xl font-black text-white">{stat.num}</span>
                <span className="text-xs text-green-100 font-bold uppercase tracking-wider">{stat.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
