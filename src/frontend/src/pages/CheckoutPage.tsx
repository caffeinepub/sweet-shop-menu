import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCart } from '../contexts/CartContext';
import { useAddOrder } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import OrderSummary from '../components/OrderSummary';
import Layout from '../components/Layout';
import BankTransferPayment from '../components/BankTransferPayment';
import GPayPayment from '../components/GPayPayment';
import UPIPayment from '../components/UPIPayment';
import { toast } from 'sonner';
import type { Order, CartItem as BackendCartItem } from '../backend';
import { Building2, Smartphone, CreditCard } from 'lucide-react';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, clearCart, getCartTotal } = useCart();
  const addOrderMutation = useAddOrder();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    streetNumber: '',
    street: '',
    city: '',
    postcode: '',
    notes: '',
  });

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.streetNumber.trim()) {
      newErrors.streetNumber = 'Street number is required';
    }

    if (!formData.street.trim()) {
      newErrors.street = 'Street name is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.postcode.trim()) {
      newErrors.postcode = 'Postal code is required';
    }

    if (!selectedPaymentMethod) {
      newErrors.paymentMethod = 'Please select a payment method';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fill in all required fields and select a payment method');
      return;
    }

    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    const deliveryCharge = 50;
    const totalPrice = getCartTotal() + deliveryCharge;

    const backendItems: BackendCartItem[] = items.map((item) => ({
      productId: BigInt(Math.abs(hashString(item.productId))),
      productName: item.productName,
      quantity: BigInt(item.quantity),
      price: BigInt(item.price),
    }));

    const order: Order = {
      id: BigInt(Date.now()),
      userId: BigInt(1),
      userAddress: {
        streetNumber: formData.streetNumber,
        street: formData.street,
        city: formData.city,
        postcode: formData.postcode,
      },
      items: backendItems,
      note: formData.notes,
      totalPrice: BigInt(totalPrice),
      paymentMethod: selectedPaymentMethod,
      paymentStatus: 'pending',
    };

    try {
      await addOrderMutation.mutateAsync(order);
      
      // Store payment info in sessionStorage for the confirmation page
      sessionStorage.setItem('orderPaymentInfo', JSON.stringify({
        paymentMethod: selectedPaymentMethod,
        totalAmount: totalPrice,
      }));
      
      clearCart();
      navigate({ to: '/order-confirmation' });
    } catch (error) {
      console.error('Order submission error:', error);
      toast.error('Failed to place order. Please try again.');
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  if (items.length === 0) {
    return (
      <Layout>
        <main className="container mx-auto px-4 py-12">
          <Card className="max-w-md mx-auto text-center">
            <CardContent className="p-12">
              <h2 className="text-2xl font-display font-bold text-deep-red mb-4">
                Your cart is empty
              </h2>
              <p className="text-muted-foreground mb-6">
                Add some items to your cart before checking out
              </p>
              <Button
                onClick={() => navigate({ to: '/' })}
                className="bg-gradient-to-r from-saffron to-gold hover:from-saffron/90 hover:to-gold/90 text-white"
              >
                Continue Shopping
              </Button>
            </CardContent>
          </Card>
        </main>
      </Layout>
    );
  }

  const deliveryCharge = 50;
  const totalAmount = getCartTotal() + deliveryCharge;

  return (
    <Layout>
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-display font-bold text-deep-red mb-8 text-center">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-2 border-gold/20">
              <CardHeader className="bg-gradient-to-br from-background to-gold/5">
                <CardTitle className="text-2xl font-display text-deep-red">
                  Delivery Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="fullName" className="text-deep-red font-semibold">
                      Full Name *
                    </Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className={`mt-1 ${errors.fullName ? 'border-destructive' : 'border-gold/30'}`}
                      placeholder="Enter your full name"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-destructive mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-deep-red font-semibold">
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`mt-1 ${errors.phone ? 'border-destructive' : 'border-gold/30'}`}
                      placeholder="10-digit phone number"
                    />
                    {errors.phone && (
                      <p className="text-xs text-destructive mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="streetNumber" className="text-deep-red font-semibold">
                        Street Number *
                      </Label>
                      <Input
                        id="streetNumber"
                        name="streetNumber"
                        value={formData.streetNumber}
                        onChange={handleInputChange}
                        className={`mt-1 ${errors.streetNumber ? 'border-destructive' : 'border-gold/30'}`}
                        placeholder="Building/House number"
                      />
                      {errors.streetNumber && (
                        <p className="text-xs text-destructive mt-1">{errors.streetNumber}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="street" className="text-deep-red font-semibold">
                        Street Name *
                      </Label>
                      <Input
                        id="street"
                        name="street"
                        value={formData.street}
                        onChange={handleInputChange}
                        className={`mt-1 ${errors.street ? 'border-destructive' : 'border-gold/30'}`}
                        placeholder="Street name"
                      />
                      {errors.street && (
                        <p className="text-xs text-destructive mt-1">{errors.street}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city" className="text-deep-red font-semibold">
                        City *
                      </Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className={`mt-1 ${errors.city ? 'border-destructive' : 'border-gold/30'}`}
                        placeholder="City"
                      />
                      {errors.city && (
                        <p className="text-xs text-destructive mt-1">{errors.city}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="postcode" className="text-deep-red font-semibold">
                        Postal Code *
                      </Label>
                      <Input
                        id="postcode"
                        name="postcode"
                        value={formData.postcode}
                        onChange={handleInputChange}
                        className={`mt-1 ${errors.postcode ? 'border-destructive' : 'border-gold/30'}`}
                        placeholder="Postal code"
                      />
                      {errors.postcode && (
                        <p className="text-xs text-destructive mt-1">{errors.postcode}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="notes" className="text-deep-red font-semibold">
                      Order Notes (Optional)
                    </Label>
                    <Textarea
                      id="notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      className="mt-1 border-gold/30"
                      placeholder="Any special instructions for your order"
                      rows={4}
                    />
                  </div>

                  <div>
                    <Label className="text-deep-red font-semibold mb-3 block">
                      Payment Method *
                    </Label>
                    <RadioGroup
                      value={selectedPaymentMethod}
                      onValueChange={(value) => {
                        setSelectedPaymentMethod(value);
                        if (errors.paymentMethod) {
                          setErrors((prev) => ({ ...prev, paymentMethod: '' }));
                        }
                      }}
                      className="space-y-3"
                    >
                      <Card className={`cursor-pointer transition-all ${selectedPaymentMethod === 'bank' ? 'border-2 border-saffron bg-saffron/5' : 'border border-gold/20 hover:border-gold/40'}`}>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <RadioGroupItem value="bank" id="bank" />
                            <Label htmlFor="bank" className="flex items-center gap-3 cursor-pointer flex-1">
                              <div className="p-2 bg-gradient-to-br from-saffron/10 to-gold/10 rounded-lg">
                                <Building2 className="w-5 h-5 text-deep-red" />
                              </div>
                              <div>
                                <p className="font-semibold text-deep-red">Bank Transfer</p>
                                <p className="text-xs text-muted-foreground">Direct bank account transfer</p>
                              </div>
                            </Label>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className={`cursor-pointer transition-all ${selectedPaymentMethod === 'gpay' ? 'border-2 border-saffron bg-saffron/5' : 'border border-gold/20 hover:border-gold/40'}`}>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <RadioGroupItem value="gpay" id="gpay" />
                            <Label htmlFor="gpay" className="flex items-center gap-3 cursor-pointer flex-1">
                              <div className="p-2 bg-gradient-to-br from-saffron/10 to-gold/10 rounded-lg">
                                <Smartphone className="w-5 h-5 text-deep-red" />
                              </div>
                              <div>
                                <p className="font-semibold text-deep-red">Google Pay</p>
                                <p className="text-xs text-muted-foreground">Pay using GPay QR code</p>
                              </div>
                            </Label>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className={`cursor-pointer transition-all ${selectedPaymentMethod === 'upi' ? 'border-2 border-saffron bg-saffron/5' : 'border border-gold/20 hover:border-gold/40'}`}>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <RadioGroupItem value="upi" id="upi" />
                            <Label htmlFor="upi" className="flex items-center gap-3 cursor-pointer flex-1">
                              <div className="p-2 bg-gradient-to-br from-saffron/10 to-gold/10 rounded-lg">
                                <CreditCard className="w-5 h-5 text-deep-red" />
                              </div>
                              <div>
                                <p className="font-semibold text-deep-red">UPI</p>
                                <p className="text-xs text-muted-foreground">PhonePe, Paytm, and other UPI apps</p>
                              </div>
                            </Label>
                          </div>
                        </CardContent>
                      </Card>
                    </RadioGroup>
                    {errors.paymentMethod && (
                      <p className="text-xs text-destructive mt-2">{errors.paymentMethod}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={addOrderMutation.isPending}
                    className="w-full bg-gradient-to-r from-saffron to-gold hover:from-saffron/90 hover:to-gold/90 text-white font-semibold text-lg py-6"
                  >
                    {addOrderMutation.isPending ? 'Placing Order...' : 'Place Order'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {selectedPaymentMethod === 'bank' && <BankTransferPayment />}
            {selectedPaymentMethod === 'gpay' && <GPayPayment />}
            {selectedPaymentMethod === 'upi' && <UPIPayment amount={totalAmount} />}
          </div>

          <div className="lg:col-span-1">
            <OrderSummary />
          </div>
        </div>
      </main>
    </Layout>
  );
}

// Simple hash function to convert string IDs to numbers
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return hash;
}
