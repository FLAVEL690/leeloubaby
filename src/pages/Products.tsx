import { useState } from 'react';
import { ShoppingCart, Filter, Search, ChevronRight, Info, Plus, Minus, ArrowUpDown } from 'lucide-react';

const PRODUCTS = [
  { id: 1, name: "Purée Douceur de Carotte", category: "Légumes", age: "Dès 6 mois", price: 1500, img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=600&auto=format&fit=crop", desc: "100% carottes douces de l'Ouest Cameroun, cuites doucement à la vapeur." },
  { id: 2, name: "Délice Pomme Banane", category: "Fruits", age: "Dès 6 mois", price: 1500, img: "https://i.pinimg.com/736x/e0/02/50/e0025097316965cf0e18be4f0e02662b.jpg", desc: "Compote lisse de pommes croquantes et de bananes douces mûries au soleil." },
  { id: 3, name: "Riz Cantonnais au Poisson", category: "Plat Complet", age: "Dès 8 mois", price: 2000, img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600&auto=format&fit=crop", desc: "Riz savoureux mijoté avec du filet de poisson blanc frais et des petits pois." },
  { id: 4, name: "Bouillie Nutritive Maïs", category: "Bouillie", age: "Dès 6 mois", price: 1200, img: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=600&auto=format&fit=crop", desc: "Céréales de maïs blanc enrichies pour un apport énergétique journalier complet." },
  { id: 5, name: "Purée Patate Douce", category: "Légumes", age: "Dès 6 mois", price: 1500, img: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?q=80&w=600&auto=format&fit=crop", desc: "Patates douces sélectionnées cuites sous vide pour conserver les sucres sains naturels." },
  { id: 6, name: "Petit Pot Rôti Légumes", category: "Plat Complet", age: "Dès 10 mois", price: 2200, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop", desc: "Courgettes, carottes et pommes de terre fondantes pour stimuler la mastication." },
  { id: 7, name: "Pack Découverte Leelou", category: "Packs Bébé", age: "Dès 6 mois", price: 7000, img: "https://images.unsplash.com/photo-1543362906-acfc16c67564?q=80&w=600&auto=format&fit=crop", desc: "Assortiment d'excellence de 5 petits pots variés pour initier la diversification." },
];

const CATEGORIES = ["Toutes", "Fruits", "Légumes", "Plat Complet", "Bouillie", "Packs Bébé"];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("Toutes");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  
  // Track quantity per product ID
  const [quantities, setQuantities] = useState<Record<number, number>>({
    1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1
  });

  const handleIncrement = (id: number) => {
    setQuantities(prev => ({ ...prev, [id]: Math.min(99, prev[id] + 1) }));
  };

  const handleDecrement = (id: number) => {
    setQuantities(prev => ({ ...prev, [id]: Math.max(1, prev[id] - 1) }));
  };

  const getCategoryCount = (category: string) => {
    if (category === "Toutes") return PRODUCTS.length;
    return PRODUCTS.filter(p => p.category === category).length;
  };

  // 1. Filtering by Category & Search
  let filtered = PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === "Toutes" || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // 2. Sorting
  if (sortBy === "price-asc") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  return (
    <div className="font-sans bg-soft-bg min-h-screen pb-24">
      {/* Dynamic Header */}
      <section className="relative py-20 px-4 text-center overflow-hidden border-b border-gray-100 bg-gray-50">
        <img 
          src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=1600&auto=format&fit=crop"
          alt="Ingrédients frais bébé"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25 select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pastel-yellow/95 via-pastel-yellow/85 to-soft-bg/95"></div>
        <div className="absolute top-0 right-1/10 w-64 h-64 bg-pastel-orange/50 rounded-full blur-3xl -z-10 animate-float"></div>
        <div className="mx-auto max-w-3xl relative z-10 space-y-4">
          <span className="text-brand-orange font-extrabold tracking-widest uppercase text-xs">
            Notre Catalogue d'Élite
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
            Des recettes naturelles pour grandir en pleine santé
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto font-medium">
            Une gamme complète certifiée sans additifs chimiques, adaptée à chaque étape de la diversification de bébé.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Sidebar: Filters */}
          <div className="lg:w-68 shrink-0">
            <div className="bg-white p-6 rounded-3xl border border-gray-100/80 premium-card-shadow sticky top-28 space-y-6">
              
              <div className="flex items-center gap-2 text-gray-900 font-bold border-b border-gray-50 pb-4">
                <Filter className="w-5 h-5 text-brand-green" />
                <h2>Catégories</h2>
              </div>
              
              <ul className="space-y-1">
                {CATEGORIES.map(cat => {
                  const isActive = activeCategory === cat;
                  return (
                    <li key={cat}>
                      <button
                        onClick={() => setActiveCategory(cat)}
                        className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                          isActive 
                            ? 'bg-brand-green text-white shadow-md shadow-emerald-600/10' 
                            : 'text-gray-600 hover:bg-green-50/50 hover:text-brand-green'
                        }`}
                      >
                        <span>{cat}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                          isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
                        }`}>
                          {getCategoryCount(cat)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Little banner trust */}
              <div className="bg-pastel-green/40 p-4 rounded-2xl flex items-start gap-2.5">
                <Info className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                <p className="text-[10.5px] text-emerald-800 font-semibold leading-relaxed">
                  Livraison fraîcheur sous température contrôlée sur Yaoundé et Douala.
                </p>
              </div>

            </div>
          </div>

          {/* Right Area: Products Grid with active Search and Sort */}
          <div className="flex-grow space-y-6">
            
            {/* Search and Sort Toolbar */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100/80 premium-card-shadow flex flex-col md:flex-row gap-4 items-center justify-between">
              
              {/* Search input bar */}
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher une purée, un ingrédient..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-50 hover:bg-gray-100/50 focus:bg-white text-sm pl-10 pr-4 py-2.5 rounded-xl border border-gray-200/60 focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all placeholder:text-gray-400 font-bold"
                />
              </div>

              {/* Sorting options bar */}
              <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                <ArrowUpDown className="w-4 h-4 text-gray-400 shrink-0" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-gray-50 hover:bg-gray-100/50 focus:bg-white text-xs font-bold px-3 py-2.5 rounded-xl border border-gray-200/60 focus:outline-none focus:ring-2 focus:ring-brand-green transition-all"
                >
                  <option value="default">Tri par défaut</option>
                  <option value="price-asc">Prix : croissant</option>
                  <option value="price-desc">Prix : décroissant</option>
                </select>
              </div>

            </div>

            {/* Product Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product, idx) => {
                const q = quantities[product.id] || 1;
                const total = product.price * q;
                const encodedMsg = encodeURIComponent(
                  `Bonjour Leelou Baby Food,\n\nJe souhaite passer une commande :\n- Produit: ${product.name}\n- Quantité: ${q}\n- Total estimé: ${total} FCFA\n\nMerci de me recontacter pour confirmer la livraison.`
                );

                return (
                  <div 
                    key={product.id} 
                    className={`bg-white rounded-3xl overflow-hidden border border-gray-100/80 premium-card-shadow ${
                      idx % 2 === 0 ? 'kids-pop-hover' : 'kids-pop-hover-reverse'
                    } flex flex-col justify-between`}
                  >
                    
                    {/* Media container */}
                    <div className="relative h-56 bg-gray-50 overflow-hidden">
                      <img 
                        src={product.img} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
                      />
                      <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-black text-gray-700 uppercase tracking-wider shadow-sm">
                        {product.age}
                      </span>
                    </div>

                    {/* Content area */}
                    <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-extrabold text-brand-green uppercase tracking-widest">
                            {product.category}
                          </span>
                          <span className="text-xs font-bold text-gray-400">
                            {product.price} FCFA / u
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 leading-snug">
                          {product.name}
                        </h3>
                        <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                          {product.desc}
                        </p>
                      </div>

                      {/* Dynamic quantities controller and purchase actions */}
                      <div className="pt-4 border-t border-gray-50 space-y-3">
                        
                        {/* Quantity Counter */}
                        <div className="flex items-center justify-between bg-gray-50 p-1.5 rounded-xl">
                          <span className="text-xs font-extrabold text-gray-500 pl-2">Quantité</span>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => handleDecrement(product.id)}
                              className="p-1 rounded-lg bg-white text-gray-600 hover:text-brand-orange border border-gray-150 transition-colors"
                              aria-label="Diminuer la quantité"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-sm font-black text-gray-800 w-4 text-center">
                              {q}
                            </span>
                            <button
                              onClick={() => handleIncrement(product.id)}
                              className="p-1 rounded-lg bg-white text-gray-600 hover:text-brand-green border border-gray-150 transition-colors"
                              aria-label="Augmenter la quantité"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Order Action Button */}
                        <div className="flex items-center justify-between">
                          <div className="flex flex-col">
                            <span className="text-[9px] font-bold text-gray-400 uppercase">Sous-total</span>
                            <span className="font-extrabold text-brand-orange text-base">
                              {total} FCFA
                            </span>
                          </div>
                          
                          <a 
                            href={`https://wa.me/237694342007?text=${encodedMsg}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-brand-green hover:bg-emerald-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl flex items-center gap-2 hover:shadow-lg hover:shadow-emerald-600/10 active:scale-95 transition-all shadow-sm"
                          >
                            <ShoppingCart className="w-4 h-4" />
                            Commander
                          </a>
                        </div>

                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Zero product state */}
            {filtered.length === 0 && (
              <div className="text-center py-16 bg-white rounded-3xl border border-gray-100/80 premium-card-shadow space-y-3">
                <Info className="w-12 h-12 text-gray-300 mx-auto" />
                <h3 className="font-bold text-lg text-gray-900">Aucun produit trouvé</h3>
                <p className="text-sm text-gray-400 max-w-sm mx-auto">
                  Aucun pot ne correspond à votre recherche. Réessayez avec d'autres termes ou modifiez vos filtres de catégorie.
                </p>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
