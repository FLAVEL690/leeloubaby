import React, { useState } from 'react';
import { Phone, MapPin, Send, HelpCircle, Calendar, ShieldCheck, ShoppingBag } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Yaoundé',
    neighborhood: '',
    product: 'Pack Découverte Leelou',
    quantity: '1',
    deliveryDate: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const text = `Bonjour Leelou Baby Food,\n\nJe souhaite effectuer une réservation :\n- Nom : ${formData.name}\n- Téléphone : ${formData.phone}\n- Ville : ${formData.city} (Quartier: ${formData.neighborhood || "Non précisé"})\n- Produit : ${formData.product} (Quantité: ${formData.quantity})\n- Date de livraison souhaitée : ${formData.deliveryDate || "Dès que possible"}\n- Note/Message : ${formData.message || "Aucune"}\n\nMerci de me confirmer la commande !`;
    
    const encodedText = encodeURIComponent(text);
    // Open in new window/tab
    window.open(`https://wa.me/237694342007?text=${encodedText}`, '_blank');
  };

  const productsList = [
    "Pack Découverte Leelou (7000 FCFA)",
    "Purée Douceur de Carotte (1500 FCFA)",
    "Délice Pomme Banane (1500 FCFA)",
    "Riz Cantonnais au Poisson (2000 FCFA)",
    "Bouillie Nutritive Maïs (1200 FCFA)",
    "Purée Patate Douce (1500 FCFA)",
    "Petit Pot Rôti Légumes (2200 FCFA)"
  ];

  return (
    <div className="font-sans pb-24 bg-soft-bg">
      
      {/* Cover Header */}
      <section className="relative py-24 px-4 text-center overflow-hidden border-b border-gray-100 bg-gray-50">
        <img 
          src="https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=1600&auto=format&fit=crop"
          alt="Jouets et univers bébé sain"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25 select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pastel-blue/95 via-pastel-blue/85 to-soft-bg/95"></div>
        <div className="absolute top-0 right-1/3 w-80 h-80 bg-pastel-green/30 rounded-full blur-3xl -z-10 animate-float"></div>
        <div className="mx-auto max-w-3xl relative z-10 space-y-4">
          <span className="text-brand-blue font-extrabold tracking-widest uppercase text-xs">
            Réservations &amp; Service Client
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
            Planifiez la livraison des petits repas de votre bébé
          </h1>
          <p className="text-lg text-blue-950/80 max-w-xl mx-auto font-medium">
            Remplissez notre formulaire de réservation ci-dessous. Votre commande sera immédiatement transmise à notre service logistique sur WhatsApp pour confirmation.
          </p>
        </div>
      </section>

      {/* Main Form & Contact coordinates */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Coordinates */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 premium-card-shadow space-y-6">
              
              <div className="space-y-2">
                <span className="text-[10px] font-black text-brand-green uppercase tracking-wider bg-pastel-green px-3 py-1 rounded-full w-fit">
                  Bureaux &amp; Laboratoires
                </span>
                <h2 className="text-2xl font-black text-gray-900">Leelou Baby Food Cameroun</h2>
                <p className="text-xs text-gray-500 font-bold">Heures d'ouverture : Lun - Sam / 8h00 - 18h00</p>
              </div>

              {/* Specific Locations */}
              <div className="space-y-4 pt-4 border-t border-gray-50">
                
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-pastel-green rounded-xl text-brand-green shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-gray-900">Siège Social &amp; Labo Yaoundé</h3>
                    <p className="text-xs text-gray-500 leading-relaxed font-semibold mt-0.5">
                      Bastos, Rue de la sécurité, Yaoundé, Cameroun
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-pastel-blue rounded-xl text-brand-blue shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-gray-900">Point relais &amp; Logistique Douala</h3>
                    <p className="text-xs text-gray-500 leading-relaxed font-semibold mt-0.5">
                      Bonapriso, Avenue de l'indépendance, Douala, Cameroun
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-pastel-orange rounded-xl text-brand-orange shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-gray-900">Assistance Téléphonique</h3>
                    <p className="text-xs text-gray-500 leading-relaxed font-semibold mt-0.5">
                      +237 694 34 20 07 / +237 690 81 56 20
                    </p>
                  </div>
                </div>

              </div>

              {/* Trust Badge */}
              <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                <p className="text-xs text-emerald-800 leading-relaxed font-semibold">
                  Votre santé nous tient à cœur. Toutes nos transactions font l'objet d'un suivi traçable par email ou reçu de caisse digitalisé.
                </p>
              </div>

            </div>
          </div>

          {/* Right Column: Advanced Order/Reservation Form */}
          <div className="lg:col-span-7">
            <form 
              onSubmit={handleSubmit}
              className="bg-white p-8 sm:p-10 rounded-[2.5rem] border border-gray-100 premium-card-shadow space-y-6"
            >
              <div className="flex items-center gap-3 border-b border-gray-50 pb-4">
                <ShoppingBag className="w-6 h-6 text-brand-green" />
                <div>
                  <h2 className="text-xl font-black text-gray-900">Formulaire de Commande</h2>
                  <p className="text-xs text-gray-500 font-bold">Réponse moyenne en moins de 15 minutes</p>
                </div>
              </div>

              {/* Personal Info Grid */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-gray-700 uppercase tracking-wider">Votre Nom</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Amina Bello"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-gray-50 hover:bg-gray-100/50 focus:bg-white text-sm px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all font-semibold"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-gray-700 uppercase tracking-wider">Téléphone (WhatsApp)</label>
                  <input
                    type="tel"
                    required
                    placeholder="Ex: 694342007"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-gray-50 hover:bg-gray-100/50 focus:bg-white text-sm px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all font-semibold"
                  />
                </div>
              </div>

              {/* City & Neighborhood */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-gray-700 uppercase tracking-wider">Ville de Livraison</label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="w-full bg-gray-50 hover:bg-gray-100/50 focus:bg-white text-sm px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all font-bold"
                  >
                    <option value="Yaoundé">Yaoundé</option>
                    <option value="Douala">Douala</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-black text-gray-700 uppercase tracking-wider">Quartier exact</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Bastos / Bonapriso"
                    value={formData.neighborhood}
                    onChange={(e) => setFormData({...formData, neighborhood: e.target.value})}
                    className="w-full bg-gray-50 hover:bg-gray-100/50 focus:bg-white text-sm px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all font-semibold"
                  />
                </div>
              </div>

              {/* Product Selection */}
              <div className="grid md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-1.5">
                  <label className="text-xs font-black text-gray-700 uppercase tracking-wider">Produit choisi</label>
                  <select
                    value={formData.product}
                    onChange={(e) => setFormData({...formData, product: e.target.value})}
                    className="w-full bg-gray-50 hover:bg-gray-100/50 focus:bg-white text-sm px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all font-bold"
                  >
                    {productsList.map((p, idx) => (
                      <option key={idx} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-black text-gray-700 uppercase tracking-wider">Quantité</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                    className="w-full bg-gray-50 hover:bg-gray-100/50 focus:bg-white text-sm px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all font-extrabold text-center"
                  />
                </div>
              </div>

              {/* Target Date */}
              <div className="space-y-1.5">
                <label className="text-xs font-black text-gray-700 uppercase tracking-wider flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  Date de Livraison Souhaitée
                </label>
                <input
                  type="date"
                  required
                  value={formData.deliveryDate}
                  onChange={(e) => setFormData({...formData, deliveryDate: e.target.value})}
                  className="w-full bg-gray-50 hover:bg-gray-100/50 focus:bg-white text-sm px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all font-bold"
                />
              </div>

              {/* Custom message box */}
              <div className="space-y-1.5">
                <label className="text-xs font-black text-gray-700 uppercase tracking-wider">Remarques ou Contre-indications (Optionnel)</label>
                <textarea
                  rows={3}
                  placeholder="Ex: Mon bébé est allergique aux produits laitiers, merci de bien vérifier."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-gray-50 hover:bg-gray-100/50 focus:bg-white text-sm px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all font-semibold"
                />
              </div>

              {/* Order Submit Trigger */}
              <button
                type="submit"
                className="w-full bg-brand-green hover:bg-emerald-600 text-white font-extrabold text-sm py-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-emerald-600/10 active:scale-98 transition-all"
              >
                <Send className="w-4 h-4" />
                Réserver ma livraison via WhatsApp
              </button>

            </form>
          </div>

        </div>
      </section>

    </div>
  );
}
