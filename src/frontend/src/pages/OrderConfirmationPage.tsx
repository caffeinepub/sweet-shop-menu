import { useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Layout from '../components/Layout';
import BankTransferPayment from '../components/BankTransferPayment';
import GPayPayment from '../components/GPayPayment';
import UPIPayment from '../components/UPIPayment';
import { CheckCircle2, Home } from 'lucide-react';

interface OrderPaymentInfo {
  paymentMethod: string;
  totalAmount: number;
}

export default function OrderConfirmationPage() {
  const navigate = useNavigate();
  const [paymentInfo, setPaymentInfo] = useState<OrderPaymentInfo | null>(null);

  useEffect(() => {
    // Retrieve payment info from sessionStorage
    const storedInfo = sessionStorage.getItem('orderPaymentInfo');
    if (storedInfo) {
      try {
        const parsed = JSON.parse(storedInfo);
        setPaymentInfo(parsed);
        // Clear the stored info after retrieving it
        sessionStorage.removeItem('orderPaymentInfo');
      } catch (error) {
        console.error('Failed to parse payment info:', error);
      }
    }
  }, []);

  const getPaymentMethodName = (method: string) => {
    switch (method) {
      case 'bank':
        return 'Bank Transfer';
      case 'gpay':
        return 'Google Pay';
      case 'upi':
        return 'UPI';
      default:
        return 'Selected Payment Method';
    }
  };

  return (
    <Layout>
      <main className="container mx-auto px-4 py-12">
        <Card className="max-w-2xl mx-auto border-2 border-gold/20 mb-8">
          <CardContent className="p-12 text-center">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-gradient-to-r from-saffron to-gold p-4">
                <CheckCircle2 className="w-16 h-16 text-white" />
              </div>
            </div>

            <h1 className="text-4xl font-display font-bold text-deep-red mb-4">
              Order Placed Successfully!
            </h1>

            <p className="text-lg text-muted-foreground font-body mb-6">
              Thank you for your order. We've received your order and will start preparing it right away.
            </p>

            <div className="bg-gradient-to-br from-saffron/10 to-gold/10 rounded-lg p-6 mb-8 border border-gold/20">
              <h2 className="text-xl font-display font-semibold text-deep-red mb-3">
                What's Next?
              </h2>
              <ul className="text-left space-y-2 text-muted-foreground font-body">
                <li className="flex items-start gap-2">
                  <span className="text-saffron mt-1">•</span>
                  <span>Your order is being prepared with care</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-saffron mt-1">•</span>
                  <span>We'll deliver it to your address soon</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-saffron mt-1">•</span>
                  <span>Estimated delivery time: 30-45 minutes</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {paymentInfo && (
          <div className="max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl font-display font-bold text-deep-red mb-4 text-center">
              Complete Your Payment
            </h2>
            <p className="text-center text-muted-foreground font-body mb-6">
              Payment Method: <span className="font-semibold text-deep-red">{getPaymentMethodName(paymentInfo.paymentMethod)}</span>
            </p>

            {paymentInfo.paymentMethod === 'bank' && <BankTransferPayment />}
            {paymentInfo.paymentMethod === 'gpay' && <GPayPayment />}
            {paymentInfo.paymentMethod === 'upi' && <UPIPayment amount={paymentInfo.totalAmount} />}
          </div>
        )}

        <div className="max-w-2xl mx-auto text-center">
          <Button
            onClick={() => navigate({ to: '/' })}
            className="bg-gradient-to-r from-saffron to-gold hover:from-saffron/90 hover:to-gold/90 text-white"
          >
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Button>

          <p className="text-sm text-muted-foreground font-body mt-8">
            For any queries, please contact us during business hours
          </p>
        </div>
      </main>
    </Layout>
  );
}
