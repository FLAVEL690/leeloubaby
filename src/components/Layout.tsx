import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Baby, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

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
    <div className="flex min-h-screen flex-col font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <div className="p-2 bg-pastel-green rounded-full">
                  <Baby className="h-8 w-8 text-brand-green" />
                </div>
                <span className="text-2xl font-extrabold text-brand-green tracking-tight">Leelou<span className="text-brand-orange">Baby</span></span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`inline-flex items-center px-1 pt-1 text-sm font-semibold border-b-2 transition-colors ${
                    isActive(item.href)
                      ? 'border-brand-green text-brand-green'
                      : 'border-transparent text-gray-500 hover:border-brand-green hover:text-brand-green'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center">
              <Link
                to="/products"
                className="bg-brand-orange text-white px-5 py-2.5 rounded-full font-bold hover:bg-orange-600 transition-colors shadow-sm"
              >
                Découvrir
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500"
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
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="space-y-1 pb-3 pt-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block border-l-4 py-2 pl-3 pr-4 text-base font-medium ${
                    isActive(item.href)
                      ? 'border-brand-green bg-green-50 text-brand-green'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-700'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="mt-4 px-4 pb-2">
                <Link
                  to="/products"
                  className="block text-center w-full bg-brand-orange text-white px-5 py-3 rounded-full font-bold hover:bg-orange-600"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Découvrir
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-brand-green text-white">
        <div className="mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-white rounded-full">
                  <Baby className="h-6 w-6 text-brand-green" />
                </div>
                <span className="text-xl font-extrabold tracking-tight">Leelou<span className="text-brand-orange">Baby</span></span>
              </div>
              <p className="text-sm text-green-100 mb-6 leading-relaxed">
                Le meilleur de la nature pour votre bébé. Petits pots et bouillies 100% naturels, confectionnés avec amour au Cameroun.
              </p>
              <div className="flex space-x-4">
                <a href="https://web.facebook.com/LeelouBabyFood/?locale=fr_FR&_rdc=1&_rdr#" className="text-green-200 hover:text-white transition-colors">
                  <span className="sr-only">Facebook</span>
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="#" className="text-green-200 hover:text-white transition-colors">
                  <span className="sr-only">Instagram</span>
                  <Instagram className="h-6 w-6" />
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Menu</h3>
              <ul className="space-y-2 text-sm text-green-100">
                <li><Link to="/about" className="hover:text-white transition-colors">Notre Histoire</Link></li>
                <li><Link to="/products" className="hover:text-white transition-colors">Nos Produits</Link></li>
                <li><Link to="/quality" className="hover:text-white transition-colors">Qualité & Nutrition</Link></li>
                <li><Link to="/testimonials" className="hover:text-white transition-colors">Témoignages</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Légal</h3>
              <ul className="space-y-2 text-sm text-green-100">
                <li><a href="#" className="hover:text-white transition-colors">Mentions légales</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a></li>
                <li><a href="#" className="hover:text-white transition-colors">CGV</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Contact</h3>
              <ul className="space-y-3 text-sm text-green-100">
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 shrink-0" />
                  <span>+237 694 34 20 07<br />+237 690 81 56 20</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0" />
                  <span>Yaoundé et Douala<br />Cameroun</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-green-700/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-green-200">
              &copy; {new Date().getFullYear()} Leelou Baby Food. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/237694342007?text=Bonjour%20Leelou%20Baby%20Food,%20je%20souhaiterais%20avoir%20des%20informations."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
        aria-label="Contactez-nous sur WhatsApp"
      >
        <svg 
          viewBox="0 0 24 24" 
          className="w-6 h-6 fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        <span className="absolute right-full mr-3 bg-white text-gray-800 px-3 py-1.5 rounded-lg text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Besoin d'aide ? Contactez-nous
        </span>
      </a>
    </div>
  );
}
