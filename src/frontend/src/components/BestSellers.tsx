import { bestSellersData } from '../data/bestSellersData';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, TrendingUp, Award, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';

export default function BestSellers() {
  const { addToCart } = useCart();

  const getIcon = (sectionId: string) => {
    switch (sectionId) {
      case 'most-loved':
        return <Star className="w-4 h-4" />;
      case 'trending-now':
        return <TrendingUp className="w-4 h-4" />;
      case 'staff-picks':
        return <Award className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const handleAddToCart = (item: { id: string; name: string; price: number }) => {
    addToCart({
      productId: item.id,
      productName: item.name,
      price: item.price,
    });
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <section id="best-sellers" className="scroll-mt-24">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-deep-red mb-3">
          Best Sellers
        </h2>
        <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto">
          Discover what our customers love the most
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-saffron via-gold to-terracotta mx-auto mt-4 rounded-full" />
      </div>

      <Tabs defaultValue="most-loved" className="w-full">
        <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-8">
          {bestSellersData.map((section) => (
            <TabsTrigger 
              key={section.id} 
              value={section.id}
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-saffron data-[state=active]:to-gold data-[state=active]:text-white"
            >
              {getIcon(section.id)}
              <span className="hidden sm:inline">{section.title}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {bestSellersData.map((section) => (
          <TabsContent key={section.id} value={section.id}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {section.items.map((item) => (
                <Card 
                  key={item.id}
                  className="group hover:shadow-warm-lg transition-all duration-300 border-2 hover:border-gold/50"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {item.badge && (
                      <div className="absolute top-3 right-3 bg-gradient-to-r from-saffron to-gold text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                        {item.badge}
                      </div>
                    )}
                  </div>
                  <CardContent className="p-5">
                    <h3 className="text-xl font-display font-bold text-deep-red mb-2 group-hover:text-saffron transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body mb-3 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-gold text-gold" />
                        <span className="font-semibold text-deep-red">{item.rating}</span>
                        <span className="text-xs text-muted-foreground">({item.reviewCount})</span>
                      </div>
                      <span className="text-lg font-display font-bold text-deep-red">
                        ₹{item.price}
                      </span>
                    </div>
                    <Button
                      onClick={() => handleAddToCart(item)}
                      className="w-full bg-gradient-to-r from-saffron to-gold hover:from-saffron/90 hover:to-gold/90 text-white"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
