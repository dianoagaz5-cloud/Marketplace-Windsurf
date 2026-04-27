import Link from 'next/link'
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube,
  Phone,
  Mail,
  MapPin,
  Store
} from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* À propos */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-africa-orange rounded-lg flex items-center justify-center">
                <Store className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Marketplace</span>
            </div>
            <p className="text-gray-400 mb-4">
              La marketplace N°1 au Bénin pour acheter et vendre des produits, services et ebooks en toute sécurité.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="text-gray-400 hover:text-africa-orange transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-africa-orange transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-africa-orange transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-africa-orange transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Liens utiles */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Liens utiles</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/comment-acheter" className="text-gray-400 hover:text-africa-orange transition-colors">
                  Comment acheter
                </Link>
              </li>
              <li>
                <Link href="/comment-vendre" className="text-gray-400 hover:text-africa-orange transition-colors">
                  Comment vendre
                </Link>
              </li>
              <li>
                <Link href="/paiements" className="text-gray-400 hover:text-africa-orange transition-colors">
                  Méthodes de paiement
                </Link>
              </li>
              <li>
                <Link href="/livraison" className="text-gray-400 hover:text-africa-orange transition-colors">
                  Livraison
                </Link>
              </li>
              <li>
                <Link href="/securite" className="text-gray-400 hover:text-africa-orange transition-colors">
                  Sécurité
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-africa-orange transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Catégories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Catégories</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/boutique?categorie=electronique" className="text-gray-400 hover:text-africa-orange transition-colors">
                  Électronique
                </Link>
              </li>
              <li>
                <Link href="/boutique?categorie=mode" className="text-gray-400 hover:text-africa-orange transition-colors">
                  Mode & Beauté
                </Link>
              </li>
              <li>
                <Link href="/services?categorie=developpement" className="text-gray-400 hover:text-africa-orange transition-colors">
                  Développement Web
                </Link>
              </li>
              <li>
                <Link href="/services?categorie=design" className="text-gray-400 hover:text-africa-orange transition-colors">
                  Design Graphique
                </Link>
              </li>
              <li>
                <Link href="/ebooks?categorie=education" className="text-gray-400 hover:text-africa-orange transition-colors">
                  Éducation
                </Link>
              </li>
              <li>
                <Link href="/ebooks?categorie=business" className="text-gray-400 hover:text-africa-orange transition-colors">
                  Business
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-africa-orange" />
                <span className="text-gray-400">+229 XX XX XX XX</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-africa-orange" />
                <span className="text-gray-400">contact@marketplace.bj</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-africa-orange mt-1" />
                <div className="text-gray-400">
                  <p>Cotonou, Bénin</p>
                  <p>Abomey-Calavi, Bénin</p>
                  <p>Porto-Novo, Bénin</p>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="font-medium mb-2">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-3">
                Recevez nos offres exclusives
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-africa-orange text-white"
                />
                <button className="px-4 py-2 bg-africa-orange text-white rounded-r-lg hover:bg-africa-orange/90 transition-colors">
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Marketplace Bénin. Tous droits réservés.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="/mentions-legales" className="text-gray-400 hover:text-africa-orange transition-colors">
                Mentions légales
              </Link>
              <Link href="/conditions-generales" className="text-gray-400 hover:text-africa-orange transition-colors">
                Conditions générales
              </Link>
              <Link href="/confidentialite" className="text-gray-400 hover:text-africa-orange transition-colors">
                Confidentialité
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-africa-orange transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>

        {/* Paiements sécurisés */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="text-center">
            <p className="text-gray-400 text-sm mb-4">Paiements sécurisés</p>
            <div className="flex justify-center space-x-4">
              <div className="w-16 h-10 bg-yellow-400 rounded flex items-center justify-center text-gray-900 font-bold text-xs">
                MTN
              </div>
              <div className="w-16 h-10 bg-green-500 rounded flex items-center justify-center text-white font-bold text-xs">
                MOOV
              </div>
              <div className="w-16 h-10 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">
                CELTIIS
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
