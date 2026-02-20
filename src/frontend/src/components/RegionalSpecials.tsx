import { regionalData } from '../data/regionalData';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';

export default function RegionalSpecials() {
  const { addToCart } = useCart();

  const handleAddToCart = (regionId: string, specialty: { name: string; price: number }) => {
    addToCart({
      productId: `${regionId}-${specialty.name.toLowerCase().replace(/\s+/g, '-')}`,
      productName: specialty.name,
      price: specialty.price,
    });
    toast.success(`${specialty.name} added to cart!`);
  };

  return (
    <section id="regional-specials" className="scroll-mt-24">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-deep-red mb-3">
          Regional Specials
        </h2>
        <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto">
          Authentic sweets from different regions of India
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-saffron via-gold to-terracotta mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {regionalData.map((region) => (
          <Card 
            key={region.id}
            className="group overflow-hidden hover:shadow-warm-xl transition-all duration-300 border-2 hover:border-gold/50"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={region.image}
                alt={region.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute top-4 left-4">
                <Badge className="bg-gradient-to-r from-saffron to-gold text-white border-0">
                  <MapPin className="w-3 h-3 mr-1" />
                  {region.name}
                </Badge>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-muted-foreground font-body mb-4">
                {region.description}
              </p>
              <div className="space-y-2">
                <p className="text-sm font-semibold text-deep-red">Specialties:</p>
                <div className="space-y-2">
                  {region.specialties.map((specialty, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2 bg-gradient-to-r from-saffron/10 to-gold/10 rounded-lg border border-gold/20"
                    >
                      <span className="text-sm font-body text-deep-red">
                        {specialty.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-display font-bold text-deep-red">
                          ₹{specialty.price}
                        </span>
                        <Button
                          size="sm"
                          onClick={() => handleAddToCart(region.id, specialty)}
                          className="bg-gradient-to-r from-saffron to-gold hover:from-saffron/90 hover:to-gold/90 text-white h-7 px-2"
                        >
                          <ShoppingCart className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
