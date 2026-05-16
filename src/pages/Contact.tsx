import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="font-sans bg-gray-50 min-h-screen pb-20">
      <section className="bg-brand-green py-20 px-4 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Contactez-Nous & Commandez</h1>
        <p className="text-xl text-green-100 max-w-2xl mx-auto">
          Nos équipes sont à votre disposition pour vous conseiller et prendre vos commandes.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info container */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Informations Pratiques</h2>
               <div className="space-y-6">
                 <div className="flex gap-4 items-start">
                   <div className="bg-pastel-green p-3 rounded-xl shrink-0"><Phone className="text-brand-green w-6 h-6" /></div>
                   <div>
                     <h3 className="font-bold text-gray-900">Téléphone & WhatsApp</h3>
                     <p className="text-gray-600 mt-1">+237 694 34 20 07<br/>+237 690 81 56 20</p>
                   </div>
                 </div>
                 <div className="flex gap-4 items-start">
                   <div className="bg-pastel-blue p-3 rounded-xl shrink-0"><MapPin className="text-brand-blue w-6 h-6" /></div>
                   <div>
                     <h3 className="font-bold text-gray-900">Zones de Livraison</h3>
                     <p className="text-gray-600 mt-1">Yaoundé et Douala. <br/>Frais de livraison calculés selon le quartier.</p>
                   </div>
                 </div>
                 <div className="flex gap-4 items-start">
                   <div className="bg-pastel-orange p-3 rounded-xl shrink-0"><Clock className="text-brand-orange w-6 h-6" /></div>
                   <div>
                     <h3 className="font-bold text-gray-900">Horaires de Commande</h3>
                     <p className="text-gray-600 mt-1">Lundi au Samedi <br/>08h00 - 18h00 (Livraison en 24h/48h)</p>
                   </div>
                 </div>
               </div>
            </div>

            <div className="bg-brand-orange p-8 rounded-3xl text-white shadow-md">
              <h3 className="text-xl font-bold mb-2">Comment Commander ?</h3>
              <p className="mb-4">Le plus simple est de nous envoyer un message sur WhatsApp avec votre liste de produits et votre quartier de livraison.</p>
              <a href="https://wa.me/237694342007?text=Bonjour%20Leelou%20Baby%20Food,%20je%20souhaiterais%20passer%20une%20commande." target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white text-brand-orange px-6 py-3 rounded-full font-bold hover:bg-orange-50 transition-colors">
                <Send className="w-5 h-5" />
                Commander sur WhatsApp
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Écrivez-nous</h2>
            <form 
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const name = formData.get('name');
                const phone = formData.get('phone');
                const message = formData.get('message');
                const whatsappMsg = encodeURIComponent(`Bonjour Leelou Baby Food,\n\nNom: ${name}\nTéléphone: ${phone}\nMessage: ${message}`);
                window.open(`https://wa.me/237694342007?text=${whatsappMsg}`, '_blank');
              }}
            >
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-1">Nom complet</label>
                <input name="name" type="text" id="name" required className="w-full rounded-xl border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green bg-gray-50 border p-3" placeholder="Votre nom" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-1">Numéro de téléphone</label>
                <input name="phone" type="tel" id="phone" required className="w-full rounded-xl border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green bg-gray-50 border p-3" placeholder="Votre numéro" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-1">Message ou Demande</label>
                <textarea name="message" id="message" rows={4} required className="w-full rounded-xl border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green bg-gray-50 border p-3" placeholder="Comment pouvons-nous vous aider ?"></textarea>
              </div>
              <button type="submit" className="w-full bg-brand-green text-white font-bold py-4 rounded-xl hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
                Envoyer sur WhatsApp <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
