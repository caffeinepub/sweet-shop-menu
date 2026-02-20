import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, CheckCircle2, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

interface UPIPaymentProps {
  amount: number;
}

export default function UPIPayment({ amount }: UPIPaymentProps) {
  const [copied, setCopied] = useState(false);
  const upiId = 'sweetshop@sbi';
  const merchantName = 'Sweet Shop Online';

  const copyUpiId = async () => {
    try {
      await navigator.clipboard.writeText(upiId);
      setCopied(true);
      toast.success('UPI ID copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Failed to copy UPI ID');
    }
  };

  const generateUpiLink = () => {
    const params = new URLSearchParams({
      pa: upiId,
      pn: merchantName,
      am: amount.toString(),
      cu: 'INR',
    });
    return `upi://pay?${params.toString()}`;
  };

  const handlePayWithUPI = () => {
    const upiLink = generateUpiLink();
    window.location.href = upiLink;
    toast.success('Opening UPI app...');
  };

  return (
    <Card className="border-2 border-gold/20 bg-gradient-to-br from-background to-gold/5">
      <CardHeader>
        <CardTitle className="text-xl font-display text-deep-red">
          UPI Payment
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col items-center">
          <div className="bg-white p-4 rounded-lg border-2 border-gold/30 mb-4">
            <img
              src="/assets/generated/upi-payment-icon.dim_200x200.png"
              alt="UPI Payment"
              className="w-32 h-32 object-contain"
            />
          </div>

          <Button
            onClick={handlePayWithUPI}
            className="w-full bg-gradient-to-r from-saffron to-gold hover:from-saffron/90 hover:to-gold/90 text-white font-semibold mb-4"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Pay ₹{amount} with UPI
          </Button>

          <div className="w-full">
            <p className="text-sm text-muted-foreground font-body mb-2 text-center">
              Or manually enter UPI ID:
            </p>
            <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-gold/20">
              <p className="text-sm font-semibold text-deep-red font-mono">
                {upiId}
              </p>
              <Button
                variant="ghost"
                size="icon"
                onClick={copyUpiId}
                className="hover:bg-gold/10"
              >
                {copied ? (
                  <CheckCircle2 className="w-4 h-4 text-saffron" />
                ) : (
                  <Copy className="w-4 h-4 text-gold" />
                )}
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-saffron/10 to-gold/10 rounded-lg p-4 border border-gold/20">
          <h3 className="text-sm font-semibold text-deep-red mb-2 font-display">
            How to Pay:
          </h3>
          <ol className="text-xs text-muted-foreground font-body space-y-1 list-decimal list-inside">
            <li>Click "Pay with UPI" button or copy the UPI ID</li>
            <li>Select your preferred UPI app (PhonePe, Paytm, etc.)</li>
            <li>Verify the payment details and amount</li>
            <li>Complete the payment using your UPI PIN</li>
          </ol>
        </div>

        <div className="bg-saffron/10 border border-saffron/20 rounded-lg p-4">
          <p className="text-xs text-deep-red font-body">
            <strong>Note:</strong> Your order will be confirmed once the payment is received.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
