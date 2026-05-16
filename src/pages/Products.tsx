import { useState } from 'react';
import { ShoppingCart, Filter } from 'lucide-react';

const PRODUCTS = [
  { id: 1, name: "Purée Douceur de Carotte", category: "Légumes", age: "Dès 6 mois", price: 1500, img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=600&auto=format&fit=crop", desc: "100% carottes locales, sans additifs." },
  { id: 2, name: "Délice Pomme Banane", category: "Fruits", age: "Dès 6 mois", price: 1500, img: "https://i.pinimg.com/736x/e0/02/50/e0025097316965cf0e18be4f0e02662b.jpg", desc: "Une compote douce et onctueuse." },
  { id: 3, name: "Riz Cantonnais au Poisson", category: "Plat Complet", age: "Dès 8 mois", price: 2000, img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600&auto=format&fit=crop", desc: "Repas complet riche en protéines." },
  { id: 4, name: "Bouillie Nutritive Maïs", category: "Bouillie", age: "Dès 6 mois", price: 1200, img: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=600&auto=format&fit=crop", desc: "Céréales locales pour faire le plein d'énergie." },
  { id: 5, name: "Purée Patate Douce", category: "Légumes", age: "Dès 6 mois", price: 1500, img: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?q=80&w=600&auto=format&fit=crop", desc: "Douceur naturelle appréciée des bébés." },
  { id: 6, name: "Petit Pot Rôti Légumes", category: "Plat Complet", age: "Dès 10 mois", price: 2200, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop", desc: "Des morceaux fondants pour apprendre à mâcher." },
  { id: 7, name: "Pack Découverte", category: "Packs Bébé", age: "Dès 6 mois", price: 7000, img: "https://images.unsplash.com/photo-1543362906-acfc16c67564?q=80&w=600&auto=format&fit=crop", desc: "Assortiment de 5 petits pots pour tester." },
];

const CATEGORIES = ["Toutes", "Fruits", "Légumes", "Plat Complet", "Bouillie", "Packs Bébé"];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("Toutes");

  const filteredProducts = activeCategory === "Toutes" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="font-sans bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <section className="bg-pastel-yellow py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Notre Gamme Complète</h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Des saveurs naturelles pour chaque étape de la croissance de votre bébé.
        </p>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar / Filters */}
          <div className="md:w-64 shrink-0">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 sticky top-28">
              <div className="flex items-center gap-2 mb-6 text-gray-900 font-bold">
                <Filter className="w-5 h-5" />
                <h2>Catégories</h2>
              </div>
              <ul className="space-y-2">
                {CATEGORIES.map(cat => (
                  <li key={cat}>
                    <button
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full text-left px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                        activeCategory === cat 
                          ? 'bg-brand-green text-white' 
                          : 'text-gray-600 hover:bg-green-50 hover:text-brand-green'
                      }`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-grow">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
                  <div className="relative h-56 overflow-hidden bg-gray-100">
                    <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-700">
                      {product.age}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">{product.name}</h3>
                    <p className="text-sm text-gray-500 mb-4 flex-grow">{product.desc}</p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                      <span className="font-extrabold text-brand-orange text-lg">
                        {product.price} FCFA
                      </span>
                      <a 
                        href={`https://wa.me/237694342007?text=${encodeURIComponent(`Bonjour Leelou Baby Food, je souhaiterais commander le produit : ${product.name}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center bg-gray-100 hover:bg-brand-green hover:text-white text-gray-700 p-2.5 rounded-full transition-colors"
                      >
                        <ShoppingCart className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {filteredProducts.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                Aucun produit trouvé dans cette catégorie.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
