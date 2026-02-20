import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

export default function GPayPayment() {
  const [copied, setCopied] = useState(false);
  const upiId = 'sweetshop@sbi';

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

  return (
    <Card className="border-2 border-gold/20 bg-gradient-to-br from-background to-gold/5">
      <CardHeader>
        <CardTitle className="text-xl font-display text-deep-red">
          Google Pay Payment
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col items-center">
          <div className="bg-white p-4 rounded-lg border-2 border-gold/30 mb-4">
            <img
              src="/assets/generated/gpay-qr.dim_300x300.png"
              alt="Google Pay QR Code"
              className="w-64 h-64 object-contain"
            />
          </div>

          <div className="w-full">
            <p className="text-sm text-muted-foreground font-body mb-2 text-center">
              Or use UPI ID:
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
            <li>Open the Google Pay app on your phone</li>
            <li>Scan the QR code above or enter the UPI ID</li>
            <li>Verify the amount and merchant details</li>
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
