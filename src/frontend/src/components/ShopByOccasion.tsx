import { occasionData } from '../data/occasionData';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Gift } from 'lucide-react';

export default function ShopByOccasion() {
  return (
    <section id="shop-by-occasion" className="scroll-mt-24">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-deep-red mb-3">
          Shop by Occasion
        </h2>
        <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto">
          Perfect sweet selections for every celebration and special moment
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-saffron via-gold to-terracotta mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {occasionData.map((occasion) => (
          <Card 
            key={occasion.id}
            className="group overflow-hidden hover:shadow-warm-xl transition-all duration-300 border-2 hover:border-gold/50"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={occasion.banner}
                alt={`${occasion.name} banner`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-2xl font-display font-bold text-white mb-1">
                  {occasion.name}
                </h3>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-muted-foreground font-body mb-4">
                {occasion.description}
              </p>
              <Button className="w-full bg-gradient-to-r from-saffron to-gold hover:from-gold hover:to-saffron text-white">
                <Gift className="w-4 h-4 mr-2" />
                Explore Collection
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
