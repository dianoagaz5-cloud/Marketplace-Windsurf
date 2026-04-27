'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { 
  Search, 
  ShoppingCart, 
  Star, 
  Clock, 
  TrendingUp,
  Package,
  Wrench,
  BookOpen,
  Store,
  Users,
  ArrowRight,
  Play,
  Heart,
  MessageCircle
} from 'lucide-react'

export default function HomePage() {
  const [flashSaleTime, setFlashSaleTime] = useState({
    hours: 2,
    minutes: 45,
    seconds: 30
  })

  // Compte à rebours pour les ventes flash
  useEffect(() => {
    const timer = setInterval(() => {
      setFlashSaleTime(prev => {
        let { hours, minutes, seconds } = prev
        
        if (seconds > 0) {
          seconds--
        } else if (minutes > 0) {
          minutes--
          seconds = 59
        } else if (hours > 0) {
          hours--
          minutes = 59
          seconds = 59
        }
        
        return { hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Données mockées pour la démo
  const flashSales = [
    { id: 1, title: "Smartphone Samsung Galaxy", price: 85000, originalPrice: 120000, discount: 29, image: "/api/placeholder/200/200" },
    { id: 2, title: "Montre Connectée Sport", price: 35000, originalPrice: 55000, discount: 36, image: "/api/placeholder/200/200" },
    { id: 3, title: "Casque Bluetooth Pro", price: 25000, originalPrice: 40000, discount: 38, image: "/api/placeholder/200/200" },
    { id: 4, title: "Power Bank 20000mAh", price: 15000, originalPrice: 25000, discount: 40, image: "/api/placeholder/200/200" },
  ]

  const popularProducts = [
    { id: 1, title: "Ordinateur Portable HP", price: 250000, rating: 4.5, reviews: 128, image: "/api/placeholder/200/200" },
    { id: 2, title: "iPhone 13 Pro", price: 450000, rating: 4.8, reviews: 89, image: "/api/placeholder/200/200" },
    { id: 3, title: "Camera Sony Alpha", price: 320000, rating: 4.6, reviews: 67, image: "/api/placeholder/200/200" },
    { id: 4, title: "Tablette iPad Air", price: 280000, rating: 4.7, reviews: 156, image: "/api/placeholder/200/200" },
  ]

  const popularServices = [
    { id: 1, title: "Développement Web Complet", price: 150000, rating: 4.9, reviews: 234, provider: "TechDev Bénin", image: "/api/placeholder/200/200" },
    { id: 2, title: "Design Logo Professionnel", price: 75000, rating: 4.7, reviews: 189, provider: "Creative Studio", image: "/api/placeholder/200/200" },
    { id: 3, title: "Marketing Digital", price: 100000, rating: 4.8, reviews: 145, provider: "Marketing Pro", image: "/api/placeholder/200/200" },
    { id: 4, title: "Traduction FR-EN", price: 50000, rating: 4.6, reviews: 98, provider: "Translate Plus", image: "/api/placeholder/200/200" },
  ]

  const recommendedEbooks = [
    { id: 1, title: "Guide Complet du E-commerce", price: 15000, rating: 4.5, reviews: 234, author: "Expert Business", image: "/api/placeholder/200/200" },
    { id: 2, title: "Marketing Digital pour Débutants", price: 12000, rating: 4.7, reviews: 189, author: "Marketing Guru", image: "/api/placeholder/200/200" },
    { id: 3, title: "Développement Web Moderne", price: 20000, rating: 4.8, reviews: 145, author: "Dev Master", image: "/api/placeholder/200/200" },
    { id: 4, title: "Gestion d'Entreprise", price: 18000, rating: 4.6, reviews: 98, author: "Business Coach", image: "/api/placeholder/200/200" },
  ]

  const topSellers = [
    { id: 1, name: "TechStore Bénin", rating: 4.8, products: 234, sales: 1250, avatar: "/api/placeholder/50/50" },
    { id: 2, name: "Fashion Hub", rating: 4.7, products: 456, sales: 980, avatar: "/api/placeholder/50/50" },
    { id: 3, name: "Digital Services", rating: 4.9, products: 89, sales: 756, avatar: "/api/placeholder/50/50" },
    { id: 4, name: "Book Store Pro", rating: 4.6, products: 1234, sales: 2340, avatar: "/api/placeholder/50/50" },
  ]

  const categories = [
    { id: 1, name: "Électronique", icon: "smartphone", color: "bg-blue-500" },
    { id: 2, name: "Mode & Beauté", icon: "shirt", color: "bg-pink-500" },
    { id: 3, name: "Maison & Jardin", icon: "home", color: "bg-green-500" },
    { id: 4, name: "Sports & Loisirs", icon: "football", color: "bg-orange-500" },
    { id: 5, name: "Services", icon: "wrench", color: "bg-purple-500" },
    { id: 6, name: "Ebooks", icon: "book", color: "bg-red-500" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-africa-orange to-africa-yellow text-white">
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Achetez et vendez facilement au Bénin
              </h1>
              <p className="text-xl lg:text-2xl text-white/90">
                La marketplace N°1 pour les produits, services et ebooks. Paiements sécurisés MTN MoMo, Moov Money, Celtiis Cash.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-white text-africa-orange hover:bg-gray-100">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Commencer à acheter
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-africa-orange">
                  <Store className="w-5 h-5 mr-2" />
                  Devenir vendeur
                </Button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div>
                  <div className="text-3xl font-bold">50K+</div>
                  <div className="text-white/80">Produits</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">10K+</div>
                  <div className="text-white/80">Vendeurs</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">100K+</div>
                  <div className="text-white/80">Clients</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <img 
                  src="/api/placeholder/600/400" 
                  alt="Marketplace Bénin"
                  className="rounded-xl shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-4 bg-africa-green text-white rounded-lg px-4 py-2 flex items-center space-x-2">
                  <Play className="w-5 h-5" />
                  <span className="font-medium">Voir la démo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ventes Flash */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold animate-pulse">
                Ventes Flash
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-red-500" />
                <div className="flex space-x-2">
                  <div className="bg-gray-100 px-3 py-1 rounded">
                    <span className="font-bold text-red-500">{String(flashSaleTime.hours).padStart(2, '0')}</span>
                    <span className="text-gray-600 ml-1">h</span>
                  </div>
                  <div className="bg-gray-100 px-3 py-1 rounded">
                    <span className="font-bold text-red-500">{String(flashSaleTime.minutes).padStart(2, '0')}</span>
                    <span className="text-gray-600 ml-1">min</span>
                  </div>
                  <div className="bg-gray-100 px-3 py-1 rounded">
                    <span className="font-bold text-red-500">{String(flashSaleTime.seconds).padStart(2, '0')}</span>
                    <span className="text-gray-600 ml-1">s</span>
                  </div>
                </div>
              </div>
            </div>
            <Button variant="outline">
              Voir tout
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {flashSales.map((product) => (
              <div key={product.id} className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow card-hover">
                <div className="relative">
                  <img src={product.image} alt={product.title} className="w-full h-48 object-cover" />
                  <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                    -{product.discount}%
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{product.title}</h3>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-xl font-bold text-africa-orange">{product.price.toLocaleString()} FCFA</span>
                    <span className="text-sm text-gray-500 line-through">{product.originalPrice.toLocaleString()} FCFA</span>
                  </div>
                  <Button className="w-full" size="sm">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Ajouter
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catégories */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Explorer par catégories</h2>
            <p className="text-gray-600">Découvrez nos catégories populaires</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <div key={category.id} className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
                <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  <Package className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-medium text-gray-900">{category.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Produits Populaires */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Produits Populaires</h2>
              <p className="text-gray-600">Les produits les plus tendances du moment</p>
            </div>
            <Button variant="outline">
              Voir tout
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {popularProducts.map((product) => (
              <div key={product.id} className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow card-hover">
                <div className="relative">
                  <img src={product.image} alt={product.title} className="w-full h-48 object-cover" />
                  <Button variant="ghost" size="icon" className="absolute top-2 right-2 bg-white/80 hover:bg-white">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{product.title}</h3>
                  <div className="flex items-center space-x-1 mb-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-gray-600">{product.rating}</span>
                    <span className="text-sm text-gray-400">({product.reviews})</span>
                  </div>
                  <div className="text-xl font-bold text-africa-orange mb-3">{product.price.toLocaleString()} FCFA</div>
                  <Button className="w-full" size="sm">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Ajouter
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Populaires */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Services Populaires</h2>
              <p className="text-gray-600">Les services les plus demandés</p>
            </div>
            <Button variant="outline">
              Voir tout
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {popularServices.map((service) => (
              <div key={service.id} className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow card-hover">
                <div className="relative">
                  <img src={service.image} alt={service.title} className="w-full h-48 object-cover" />
                  <div className="absolute top-2 left-2 bg-africa-green text-white px-2 py-1 rounded text-xs">
                    Service
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{service.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{service.provider}</p>
                  <div className="flex items-center space-x-1 mb-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-gray-600">{service.rating}</span>
                    <span className="text-sm text-gray-400">({service.reviews})</span>
                  </div>
                  <div className="text-xl font-bold text-africa-green mb-3">{service.price.toLocaleString()} FCFA</div>
                  <Button className="w-full" size="sm" variant="outline">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Contacter
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ebooks Recommandés */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Ebooks Recommandés</h2>
              <p className="text-gray-600">Les meilleurs livres numériques</p>
            </div>
            <Button variant="outline">
              Voir tout
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedEbooks.map((ebook) => (
              <div key={ebook.id} className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow card-hover">
                <div className="relative">
                  <img src={ebook.image} alt={ebook.title} className="w-full h-48 object-cover" />
                  <div className="absolute top-2 left-2 bg-africa-blue text-white px-2 py-1 rounded text-xs">
                    Ebook
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{ebook.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{ebook.author}</p>
                  <div className="flex items-center space-x-1 mb-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-gray-600">{ebook.rating}</span>
                    <span className="text-sm text-gray-400">({ebook.reviews})</span>
                  </div>
                  <div className="text-xl font-bold text-africa-blue mb-3">{ebook.price.toLocaleString()} FCFA</div>
                  <Button className="w-full" size="sm" variant="outline">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Aperçu
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vendeurs Populaires */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Vendeurs Populaires</h2>
              <p className="text-gray-600">Découvrez nos meilleurs vendeurs</p>
            </div>
            <Button variant="outline">
              Voir tout
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {topSellers.map((seller) => (
              <div key={seller.id} className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow card-hover">
                <div className="flex items-center space-x-4 mb-4">
                  <img src={seller.avatar} alt={seller.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <h3 className="font-medium text-gray-900">{seller.name}</h3>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-600">{seller.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Produits:</span>
                    <span className="font-medium">{seller.products}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ventes:</span>
                    <span className="font-medium">{seller.sales}</span>
                  </div>
                </div>
                <Button className="w-full mt-4" size="sm" variant="outline">
                  <Store className="w-4 h-4 mr-2" />
                  Visiter boutique
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-r from-africa-orange to-africa-green text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Prêt à commencer à vendre ?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Rejoignez des milliers de vendeurs et touchez des clients dans tout le Bénin
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-africa-orange hover:bg-gray-100">
              <Store className="w-5 h-5 mr-2" />
              S'inscrire comme vendeur
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-africa-orange">
              En savoir plus
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
