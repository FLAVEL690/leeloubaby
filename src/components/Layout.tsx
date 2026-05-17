import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Baby, Phone, MapPin, Instagram, Facebook, Send, Mail, Shield, CheckCircle, ArrowRight } from 'lucide-react';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Accueil', href: '/' },
    { name: 'Notre Histoire', href: '/about' },
    { name: 'Nos Produits', href: '/products' },
    { name: 'Qualité & Nutrition', href: '/quality' },
    { name: 'Témoignages', href: '/testimonials' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex min-h-screen flex-col font-sans antialiased text-gray-800">
      {/* Premium Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/85 backdrop-blur-md shadow-md border-b border-gray-100/50 py-3'
            : 'bg-white/95 backdrop-blur-sm shadow-sm py-4'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="p-2.5 bg-pastel-green rounded-2xl group-hover:scale-105 transition-transform duration-300">
                  <Baby className="h-7 w-7 text-brand-green group-hover-kids-wiggle" />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-brand-green tracking-tight leading-none">
                    Leelou<span className="text-brand-orange">Baby</span>
                  </span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">
                    Premium Baby Food
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1 lg:space-x-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`relative px-4 py-2 text-sm font-bold transition-all duration-200 rounded-xl ${
                    isActive(item.href)
                      ? 'text-brand-green bg-pastel-green/50'
                      : 'text-gray-600 hover:text-brand-green hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                  {isActive(item.href) && (
                    <span className="absolute bottom-1.5 left-4 right-4 h-0.5 bg-brand-green rounded-full"></span>
                  )}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                to="/products"
                className="bg-brand-orange text-white px-6 py-2.5 rounded-full font-bold hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/20 active:scale-95 transition-all text-sm premium-card-shadow"
              >
                Commander en Ligne
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-xl p-2.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <span className="sr-only">Open main menu</span>
                {isMobileMenuOpen ? (
                  <X className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100/80 shadow-inner py-4 animate-fade-in">
            <div className="space-y-1.5 px-4 pb-3 pt-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block rounded-xl py-2.5 px-4 text-base font-bold transition-all ${
                    isActive(item.href)
                      ? 'bg-pastel-green text-brand-green border-l-4 border-brand-green'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-brand-green'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 px-2">
                <Link
                  to="/products"
                  className="block text-center w-full bg-brand-orange text-white py-3 rounded-xl font-bold hover:bg-orange-600 shadow-md"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Découvrir Nos Produits
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow animate-fade-in">
        <Outlet />
      </main>

      {/* Premium Corporate Footer */}
      <footer className="bg-[#094c36] text-white pt-16 pb-8 relative overflow-hidden border-t-4 border-brand-orange">
        {/* Subtle background graphics */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 md:grid-cols-2">
            
            {/* Column 1: Brand details & Newsletter */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-xl shadow-md">
                  <Baby className="h-6 w-6 text-brand-green" />
                </div>
                <span className="text-2xl font-black tracking-tight text-white">
                  Leelou<span className="text-brand-orange">Baby</span>
                </span>
              </div>
              <p className="text-sm text-green-100/90 leading-relaxed max-w-sm">
                Entreprise leader de l'alimentation infantile premium au Cameroun. Des petits pots 100% naturels élaborés sous contrôle nutritionnel strict pour le bien-être de votre bébé.
              </p>
              
              {/* Newsletter Mockup */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                  Conseils Nutritionnels par Email
                </h4>
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Merci de votre intérêt ! Cette newsletter sera bientôt active.");
                  }} 
                  className="flex max-w-md gap-2"
                >
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    required
                    className="bg-white/10 hover:bg-white/15 focus:bg-white text-white placeholder-green-200/60 focus:placeholder-gray-400 text-sm px-4 py-2.5 rounded-xl border border-green-700/60 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent flex-grow transition-all"
                  />
                  <button
                    type="submit"
                    className="bg-brand-orange text-white px-4 rounded-xl font-bold hover:bg-orange-600 transition-colors flex items-center justify-center"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>
            
            {/* Column 2: Navigation links */}
            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-brand-orange mb-6">
                Leelou Enterprise
              </h3>
              <ul className="space-y-3 text-sm text-green-100/80">
                <li>
                  <Link to="/about" className="hover:text-white hover:underline transition-all flex items-center gap-1 group">
                    <ArrowRight className="h-3 w-3 text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity" />
                    Notre Histoire
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="hover:text-white hover:underline transition-all flex items-center gap-1 group">
                    <ArrowRight className="h-3 w-3 text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity" />
                    Nos Produits
                  </Link>
                </li>
                <li>
                  <Link to="/quality" className="hover:text-white hover:underline transition-all flex items-center gap-1 group">
                    <ArrowRight className="h-3 w-3 text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity" />
                    Qualité & Nutrition
                  </Link>
                </li>
                <li>
                  <Link to="/testimonials" className="hover:text-white hover:underline transition-all flex items-center gap-1 group">
                    <ArrowRight className="h-3 w-3 text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity" />
                    Témoignages Parents
                  </Link>
                </li>
              </ul>
            </div>
            
            {/* Column 3: Legal & Standards */}
            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-brand-orange mb-6">
                Garanties & Légal
              </h3>
              <ul className="space-y-3 text-sm text-green-100/80">
                <li className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-brand-orange shrink-0" />
                  <span>Normes Certifiées</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-brand-orange shrink-0" />
                  <span>Zéro Additif</span>
                </li>
                <li className="pt-2 border-t border-green-800/40">
                  <a href="#" className="hover:text-white hover:underline transition-colors block">Mentions Légales</a>
                </li>
                <li>
                  <a href="#" className="hover:text-white hover:underline transition-colors block">Politique de Confidentialité</a>
                </li>
              </ul>
            </div>

            {/* Column 4: Delivery & Contact */}
            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-brand-orange mb-6">
                Siège & Contact
              </h3>
              <ul className="space-y-4 text-sm text-green-100/90">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-brand-orange mt-0.5" />
                  <span>
                    <strong>Cameroun</strong>
                    <br />Yaoundé, Bastos
                    <br />Douala, Bonapriso
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-brand-orange mt-0.5" />
                  <span className="font-semibold text-white">
                    +237 694 34 20 07
                    <br />+237 690 81 56 20
                  </span>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Footer Bottom Bar */}
          <div className="mt-16 border-t border-green-800/40 pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
            <p className="text-xs text-green-200/70 text-center sm:text-left">
              &copy; {new Date().getFullYear()} Leelou Baby Food Enterprise. Tous droits réservés. Agroalimentaire infantile premium au Cameroun.
            </p>
            
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a 
                href="https://web.facebook.com/LeelouBabyFood/?locale=fr_FR&_rdc=1&_rdr#" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white/10 p-2.5 rounded-full text-white hover:bg-brand-orange hover:scale-110 hover:-translate-y-1 transition-all duration-300 shadow-md"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="bg-white/10 p-2.5 rounded-full text-white hover:bg-brand-orange hover:scale-110 hover:-translate-y-1 transition-all duration-300 shadow-md"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/237694342007?text=Bonjour%20Leelou%20Baby%20Food,%20je%20souhaiterais%20avoir%20des%20informations."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4.5 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group active:scale-95 duration-300"
        aria-label="Contactez-nous sur WhatsApp"
      >
        <svg 
          viewBox="0 0 24 24" 
          className="w-7 h-7 fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        
        {/* Pulsating Active indicator */}
        <span className="absolute top-0 right-0 block h-4.5 w-4.5 rounded-full ring-2 ring-white bg-red-500 animate-pulse"></span>
        
        <span className="absolute right-full mr-4 bg-white text-gray-800 py-2.5 px-4 rounded-2xl text-xs font-extrabold shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0 whitespace-nowrap pointer-events-none border border-gray-100 flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#25D366] animate-ping"></span>
          Besoin d'aide ? Commandez par WhatsApp !
        </span>
      </a>
    </div>
  );
}
