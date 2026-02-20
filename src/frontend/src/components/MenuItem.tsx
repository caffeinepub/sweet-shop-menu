import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';
import type { MenuItem as MenuItemType } from '../data/menuData';

interface MenuItemProps {
  item: MenuItemType;
}

export default function MenuItem({ item }: MenuItemProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      productId: item.id,
      productName: item.name,
      price: item.price,
    });
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-gold/20">
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>
      <CardHeader className="bg-gradient-to-br from-background to-gold/5">
        <CardTitle className="text-xl font-display text-deep-red">
          {item.name}
        </CardTitle>
        <CardDescription className="font-body text-base">
          {item.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-body text-muted-foreground italic">
            {item.specialty}
          </span>
          <span className="text-lg font-display font-bold text-deep-red">
            ₹{item.price}
          </span>
        </div>
        <Button
          onClick={handleAddToCart}
          className="w-full bg-gradient-to-r from-saffron to-gold hover:from-saffron/90 hover:to-gold/90 text-white"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}
