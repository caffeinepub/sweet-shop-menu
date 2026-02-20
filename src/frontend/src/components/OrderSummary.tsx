import { useCart } from '../contexts/CartContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function OrderSummary() {
  const { items, getCartTotal } = useCart();

  const deliveryCharge = 50;
  const subtotal = getCartTotal();
  const total = subtotal + deliveryCharge;

  return (
    <Card className="border-2 border-gold/20 sticky top-24">
      <CardHeader className="bg-gradient-to-br from-background to-gold/5">
        <CardTitle className="text-2xl font-display text-deep-red">
          Order Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.productId} className="flex justify-between text-sm">
              <div className="flex-1">
                <p className="font-body text-deep-red">
                  {item.productName}
                </p>
                <p className="text-xs text-muted-foreground">
                  Qty: {item.quantity} × ₹{item.price}
                </p>
              </div>
              <p className="font-semibold text-deep-red">
                ₹{item.price * item.quantity}
              </p>
            </div>
          ))}

          <Separator className="bg-gold/20" />

          <div className="space-y-2">
            <div className="flex justify-between text-sm font-body">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold text-deep-red">₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-sm font-body">
              <span className="text-muted-foreground">Delivery Charges</span>
              <span className="font-semibold text-deep-red">₹{deliveryCharge}</span>
            </div>
          </div>

          <Separator className="bg-gold/20" />

          <div className="flex justify-between text-lg font-display font-bold">
            <span className="text-deep-red">Total</span>
            <span className="text-deep-red">₹{total}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
