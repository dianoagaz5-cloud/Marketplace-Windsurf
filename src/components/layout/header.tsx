'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { 
  Search, 
  ShoppingCart, 
  User, 
  Menu, 
  X,
  ChevronDown,
  Store,
  Package,
  BookOpen,
  Wrench
} from 'lucide-react'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSellDropdownOpen, setIsSellDropdownOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-africa-orange rounded-lg flex items-center justify-center">
              <Store className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Marketplace</span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher des produits, services, ebooks..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-africa-orange focus:border-transparent"
              />
            </div>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden lg:flex items-center space-x-6">
            <Link href="/" className="text-gray-700 hover:text-africa-orange transition-colors">
              Accueil
            </Link>
            <Link href="/boutique" className="text-gray-700 hover:text-africa-orange transition-colors">
              Boutique
            </Link>
            <Link href="/services" className="text-gray-700 hover:text-africa-orange transition-colors">
              Services
            </Link>
            <Link href="/ebooks" className="text-gray-700 hover:text-africa-orange transition-colors">
              Ebooks
            </Link>
            <Link href="/vendeurs" className="text-gray-700 hover:text-africa-orange transition-colors">
              Vendeurs
            </Link>
            <Link href="/a-propos" className="text-gray-700 hover:text-africa-orange transition-colors">
              À propos
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-africa-orange transition-colors">
              Contact
            </Link>
          </nav>

          {/* Actions Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Sell Dropdown */}
            <div className="relative">
              <Button
                variant="africa"
                className="flex items-center space-x-2"
                onMouseEnter={() => setIsSellDropdownOpen(true)}
                onMouseLeave={() => setIsSellDropdownOpen(false)}
              >
                <Store className="w-4 h-4" />
                <span>Commencer à vendre</span>
                <ChevronDown className="w-4 h-4" />
              </Button>
              
              {isSellDropdownOpen && (
                <div 
                  className="absolute top-full mt-2 w-56 bg-white rounded-lg shadow-lg border py-2"
                  onMouseEnter={() => setIsSellDropdownOpen(true)}
                  onMouseLeave={() => setIsSellDropdownOpen(false)}
                >
                  <Link
                    href="/vendre/produits"
                    className="flex items-center space-x-3 px-4 py-2 hover:bg-gray-50 transition-colors"
                  >
                    <Package className="w-4 h-4 text-africa-orange" />
                    <span>Vendre des produits</span>
                  </Link>
                  <Link
                    href="/vendre/services"
                    className="flex items-center space-x-3 px-4 py-2 hover:bg-gray-50 transition-colors"
                  >
                    <Wrench className="w-4 h-4 text-africa-green" />
                    <span>Proposer un service</span>
                  </Link>
                  <Link
                    href="/vendre/ebooks"
                    className="flex items-center space-x-3 px-4 py-2 hover:bg-gray-50 transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-africa-blue" />
                    <span>Vendre un ebook</span>
                  </Link>
                </div>
              )}
            </div>

            <Button variant="ghost" size="icon">
              <ShoppingCart className="w-5 h-5" />
            </Button>
            
            <Button variant="ghost" size="icon">
              <User className="w-5 h-5" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Search Bar - Mobile */}
        <div className="md:hidden pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-africa-orange focus:border-transparent"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <nav className="flex flex-col space-y-3">
              <Link href="/" className="text-gray-700 hover:text-africa-orange transition-colors">
                Accueil
              </Link>
              <Link href="/boutique" className="text-gray-700 hover:text-africa-orange transition-colors">
                Boutique
              </Link>
              <Link href="/services" className="text-gray-700 hover:text-africa-orange transition-colors">
                Services
              </Link>
              <Link href="/ebooks" className="text-gray-700 hover:text-africa-orange transition-colors">
                Ebooks
              </Link>
              <Link href="/vendeurs" className="text-gray-700 hover:text-africa-orange transition-colors">
                Vendeurs
              </Link>
              <Link href="/a-propos" className="text-gray-700 hover:text-africa-orange transition-colors">
                À propos
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-africa-orange transition-colors">
                Contact
              </Link>
              
              <div className="pt-3 border-t space-y-2">
                <Button variant="africa" className="w-full justify-start">
                  <Store className="w-4 h-4 mr-2" />
                  Commencer à vendre
                </Button>
                <div className="flex space-x-2">
                  <Button variant="ghost" className="flex-1">
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Panier
                  </Button>
                  <Button variant="ghost" className="flex-1">
                    <User className="w-5 h-5 mr-2" />
                    Compte
                  </Button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
