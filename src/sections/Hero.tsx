import { useState, useEffect } from 'react';
import type { Furniture } from '@/types';
import { ArrowRight, ShoppingCart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface HeroProps {
  featuredProducts: Furniture[];
  onProductClick: (product: Furniture) => void;
  cartCount: number;
  onCartClick: () => void;
}

export function Hero({ featuredProducts, onProductClick, cartCount, onCartClick }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (featuredProducts.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % Math.min(featuredProducts.length, 3));
    }, 5000);
    
    return () => clearInterval(interval);
  }, [featuredProducts]);

  const currentProduct = featuredProducts[currentIndex];

  const scrollToCatalog = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-rose-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000" />
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000" />
      </div>

      {/* Navigation Bar */}
      <nav className="relative z-20 flex items-center justify-between px-6 lg:px-12 py-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-amber-800 to-orange-800 bg-clip-text text-transparent">
            LuxeLiving
          </span>
        </div>
        
        <Button
          variant="outline"
          onClick={onCartClick}
          className="relative bg-white/80 backdrop-blur-sm border-amber-200 hover:bg-amber-50 hover:border-amber-300 transition-all"
        >
          <ShoppingCart className="w-5 h-5 text-amber-700" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-gradient-to-r from-amber-600 to-orange-600 text-white text-xs rounded-full flex items-center justify-center font-medium">
              {cartCount}
            </span>
          )}
        </Button>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 pt-12 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200 border-0 px-4 py-1.5 text-sm font-medium">
              ✨ Premium Furniture Collection
            </Badge>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-amber-900 via-orange-800 to-rose-800 bg-clip-text text-transparent">
                Transform Your
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-700 to-amber-700 bg-clip-text text-transparent">
                Living Space
              </span>
            </h1>
            
            <p className="text-lg text-amber-800/70 max-w-lg leading-relaxed">
              Discover our curated collection of premium furniture. From elegant sofas to 
              statement pieces, find the perfect addition to make your home truly special.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={scrollToCatalog}
                size="lg"
                className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-lg hover:shadow-xl transition-all px-8"
              >
                Explore Collection
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={onCartClick}
                className="border-amber-300 text-amber-800 hover:bg-amber-50 px-8"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                View Cart
                {cartCount > 0 && ` (${cartCount})`}
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-amber-200/50">
              <div>
                <p className="text-3xl font-bold text-amber-900">500+</p>
                <p className="text-sm text-amber-700/70">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-amber-900">200+</p>
                <p className="text-sm text-amber-700/70">Products</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-amber-900">5★</p>
                <p className="text-sm text-amber-700/70">Rating</p>
              </div>
            </div>
          </div>

          {/* Right Content - Featured Product */}
          <div className="relative">
            {currentProduct && (
              <div 
                className="relative group cursor-pointer"
                onClick={() => onProductClick(currentProduct)}
              >
                {/* Main Image Card */}
                <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-3xl">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={currentProduct.image}
                      alt={currentProduct.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Product Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
                    <Badge className="bg-amber-500 text-white border-0 mb-2">
                      Featured
                    </Badge>
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {currentProduct.name}
                    </h3>
                    <p className="text-white/80 text-sm line-clamp-2 mb-3">
                      {currentProduct.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-amber-400">
                          ${currentProduct.price.toLocaleString()}
                        </span>
                        {currentProduct.originalPrice && (
                          <span className="text-white/50 line-through">
                            ${currentProduct.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <Button 
                        size="sm" 
                        className="bg-white text-amber-900 hover:bg-amber-100"
                        onClick={(e) => {
                          e.stopPropagation();
                          onProductClick(currentProduct);
                        }}
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full opacity-20 blur-xl" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-rose-400 to-orange-400 rounded-full opacity-20 blur-xl" />
              </div>
            )}

            {/* Carousel Indicators */}
            {featuredProducts.length > 1 && (
              <div className="flex justify-center gap-2 mt-6">
                {featuredProducts.slice(0, 3).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'w-8 bg-gradient-to-r from-amber-600 to-orange-600'
                        : 'bg-amber-300 hover:bg-amber-400'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-amber-400 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-amber-500 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
