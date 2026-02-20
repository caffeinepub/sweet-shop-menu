import { offersData } from '../data/offersData';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tag, Clock, Sparkles } from 'lucide-react';

export default function OffersAndCombos() {
  return (
    <section id="offers-combos" className="scroll-mt-24">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-deep-red mb-3">
          Offers & Combos
        </h2>
        <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto">
          Amazing deals and exclusive offers you don't want to miss
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-saffron via-gold to-terracotta mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {offersData.map((offer, index) => {
          const icons = [Tag, Sparkles, Clock];
          const Icon = icons[index % icons.length];
          
          return (
            <Card 
              key={offer.id}
              className="group overflow-hidden hover:shadow-warm-xl transition-all duration-300 border-2 hover:border-gold/50"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={offer.banner}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-red-500 text-white border-0 animate-pulse">
                    HOT DEAL
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-display font-bold text-white mb-1 flex items-center gap-2">
                    <Icon className="w-6 h-6" />
                    {offer.title}
                  </h3>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground font-body mb-2">
                  {offer.description}
                </p>
                <p className="text-deep-red font-semibold mb-3">
                  {offer.details}
                </p>
                {offer.urgency && (
                  <div className="flex items-center gap-2 mb-4 p-2 bg-red-50 rounded-lg border border-red-200">
                    <Clock className="w-4 h-4 text-red-600" />
                    <p className="text-xs text-red-600 font-semibold">
                      {offer.urgency}
                    </p>
                  </div>
                )}
                <Button className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white">
                  Grab This Offer
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
