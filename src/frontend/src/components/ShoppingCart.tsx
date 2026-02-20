import { useCart } from '../contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

export default function ShoppingCart() {
  const { items, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4">
        <ShoppingBag className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-display font-semibold text-deep-red mb-2">
          Your cart is empty
        </h3>
        <p className="text-sm text-muted-foreground text-center">
          Add some delicious items to get started!
        </p>
      </div>
    );
  }

  const deliveryCharge = 50;
  const subtotal = getCartTotal();
  const total = subtotal + deliveryCharge;

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <h2 className="text-2xl font-display font-bold text-deep-red mb-6">
          Shopping Cart
        </h2>
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.productId}
              className="flex gap-4 p-4 bg-gradient-to-br from-background to-gold/5 rounded-lg border border-gold/20"
            >
              <div className="flex-1">
                <h3 className="font-display font-semibold text-deep-red mb-1">
                  {item.productName}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  ₹{item.price} each
                </p>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 border-gold/30 hover:bg-gold/10"
                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  >
                    <Minus className="w-3 h-3" />
                  </Button>
                  <span className="font-semibold text-deep-red w-8 text-center">
                    {item.quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 border-gold/30 hover:bg-gold/10"
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={() => removeFromCart(item.productId)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
                <p className="font-display font-bold text-deep-red">
                  ₹{item.price * item.quantity}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gold/20 p-4 bg-gradient-to-br from-background to-gold/5">
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm font-body">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-semibold text-deep-red">₹{subtotal}</span>
          </div>
          <div className="flex justify-between text-sm font-body">
            <span className="text-muted-foreground">Delivery Charges</span>
            <span className="font-semibold text-deep-red">₹{deliveryCharge}</span>
          </div>
          <div className="flex justify-between text-lg font-display font-bold pt-2 border-t border-gold/20">
            <span className="text-deep-red">Total</span>
            <span className="text-deep-red">₹{total}</span>
          </div>
        </div>
        <Button
          className="w-full bg-gradient-to-r from-saffron to-gold hover:from-saffron/90 hover:to-gold/90 text-white font-semibold"
          onClick={() => navigate({ to: '/checkout' })}
        >
          Proceed to Checkout
        </Button>
      </div>
    </div>
  );
}
