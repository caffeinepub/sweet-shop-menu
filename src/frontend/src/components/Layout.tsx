import { Heart, Menu, X, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '../contexts/CartContext';
import CartSidebar from './CartSidebar';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { getItemCount } = useCart();
  
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'unknown-app';

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  const navigationItems = [
    { id: 'shop-by-category', label: 'Categories' },
    { id: 'shop-by-occasion', label: 'Occasions' },
    { id: 'best-sellers', label: 'Best Sellers' },
    { id: 'customize-box', label: 'Customize' },
    { id: 'regional-specials', label: 'Regional' },
    { id: 'health-ingredients', label: 'Health Info' },
    { id: 'offers-combos', label: 'Offers' },
  ];

  const itemCount = getItemCount();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gradient-to-r from-saffron via-gold to-terracotta text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-bold tracking-wide">
                Mithai Mahal
              </h1>
              <p className="text-sm md:text-base font-body opacity-90 mt-1">
                Traditional Sweets & Delicacies
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Cart Icon */}
              <Button
                variant="ghost"
                size="icon"
                className="relative text-white hover:bg-white/10"
                onClick={() => setCartOpen(true)}
              >
                <ShoppingCart className="w-6 h-6" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-deep-red text-white text-xs border-2 border-white">
                    {itemCount}
                  </Badge>
                )}
              </Button>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex gap-4 font-body text-sm">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="hover:opacity-80 transition-opacity px-2 py-1 hover:bg-white/10 rounded"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-white hover:bg-white/10"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="lg:hidden mt-4 pb-4 border-t border-white/20 pt-4">
              <div className="flex flex-col gap-2">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left px-4 py-2 hover:bg-white/10 rounded transition-colors font-body"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>

      {children}

      <CartSidebar open={cartOpen} onOpenChange={setCartOpen} />

      <footer className="bg-gradient-to-r from-deep-red via-terracotta to-saffron text-white mt-auto">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
            <div>
              <h3 className="text-xl font-display font-bold mb-3">Mithai Mahal</h3>
              <p className="text-sm font-body opacity-90">
                Serving authentic Indian sweets and delicious food since generations.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-display font-bold mb-3">Hours</h3>
              <p className="text-sm font-body opacity-90">
                Monday - Sunday<br />
                9:00 AM - 10:00 PM
              </p>
            </div>
            <div>
              <h3 className="text-xl font-display font-bold mb-3">Contact</h3>
              <p className="text-sm font-body opacity-90">
                Visit us for the finest sweets<br />
                and delicacies in town
              </p>
            </div>
          </div>
          <div className="border-t border-white/20 pt-6 text-center">
            <p className="text-sm font-body flex items-center justify-center gap-2">
              Built with <Heart className="w-4 h-4 fill-current" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:opacity-80 transition-opacity"
              >
                caffeine.ai
              </a>
            </p>
            <p className="text-xs font-body opacity-75 mt-2">
              © {new Date().getFullYear()} Mithai Mahal. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
