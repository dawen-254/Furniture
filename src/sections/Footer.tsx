import { Sparkles, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-amber-900 to-orange-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold">LuxeLiving</span>
            </div>
            <p className="text-amber-100/80 text-sm leading-relaxed mb-6">
              Transform your living space with our curated collection of premium furniture. 
              Quality, elegance, and comfort in every piece.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-amber-100/80 hover:text-white transition-colors">Home</a></li>
              <li><a href="#catalog" className="text-amber-100/80 hover:text-white transition-colors">Catalog</a></li>
              <li><a href="#" className="text-amber-100/80 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-amber-100/80 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Categories</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-amber-100/80 hover:text-white transition-colors">Sofas</a></li>
              <li><a href="#" className="text-amber-100/80 hover:text-white transition-colors">Armchairs</a></li>
              <li><a href="#" className="text-amber-100/80 hover:text-white transition-colors">Beds</a></li>
              <li><a href="#" className="text-amber-100/80 hover:text-white transition-colors">Shelves</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-300 mt-0.5 flex-shrink-0" />
                <span className="text-amber-100/80 text-sm">
                  123 Furniture Street, Design District<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-300 flex-shrink-0" />
                <span className="text-amber-100/80 text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-300 flex-shrink-0" />
                <span className="text-amber-100/80 text-sm">hello@luxeliving.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-amber-100/60 text-sm">
            © 2024 LuxeLiving. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-amber-100/60 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-amber-100/60 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
