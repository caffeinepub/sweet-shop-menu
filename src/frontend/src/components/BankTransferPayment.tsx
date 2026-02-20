import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

export default function BankTransferPayment() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const bankDetails = {
    accountNumber: '1234567890123456',
    ifscCode: 'SBIN0001234',
    accountHolder: 'Sweet Shop Online',
    bankName: 'State Bank of India',
  };

  const copyToClipboard = async (text: string, fieldName: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      toast.success(`${fieldName} copied to clipboard`);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (error) {
      toast.error('Failed to copy to clipboard');
    }
  };

  return (
    <Card className="border-2 border-gold/20 bg-gradient-to-br from-background to-gold/5">
      <CardHeader>
        <CardTitle className="text-xl font-display text-deep-red">
          Bank Transfer Details
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground font-body">
          Please transfer the order amount to the following bank account:
        </p>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-gold/20">
            <div>
              <p className="text-xs text-muted-foreground font-body">Account Number</p>
              <p className="text-sm font-semibold text-deep-red font-mono">
                {bankDetails.accountNumber}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => copyToClipboard(bankDetails.accountNumber, 'Account Number')}
              className="hover:bg-gold/10"
            >
              {copiedField === 'Account Number' ? (
                <CheckCircle2 className="w-4 h-4 text-saffron" />
              ) : (
                <Copy className="w-4 h-4 text-gold" />
              )}
            </Button>
          </div>

          <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-gold/20">
            <div>
              <p className="text-xs text-muted-foreground font-body">IFSC Code</p>
              <p className="text-sm font-semibold text-deep-red font-mono">
                {bankDetails.ifscCode}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => copyToClipboard(bankDetails.ifscCode, 'IFSC Code')}
              className="hover:bg-gold/10"
            >
              {copiedField === 'IFSC Code' ? (
                <CheckCircle2 className="w-4 h-4 text-saffron" />
              ) : (
                <Copy className="w-4 h-4 text-gold" />
              )}
            </Button>
          </div>

          <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-gold/20">
            <div>
              <p className="text-xs text-muted-foreground font-body">Account Holder</p>
              <p className="text-sm font-semibold text-deep-red">
                {bankDetails.accountHolder}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => copyToClipboard(bankDetails.accountHolder, 'Account Holder')}
              className="hover:bg-gold/10"
            >
              {copiedField === 'Account Holder' ? (
                <CheckCircle2 className="w-4 h-4 text-saffron" />
              ) : (
                <Copy className="w-4 h-4 text-gold" />
              )}
            </Button>
          </div>

          <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-gold/20">
            <div>
              <p className="text-xs text-muted-foreground font-body">Bank Name</p>
              <p className="text-sm font-semibold text-deep-red">
                {bankDetails.bankName}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => copyToClipboard(bankDetails.bankName, 'Bank Name')}
              className="hover:bg-gold/10"
            >
              {copiedField === 'Bank Name' ? (
                <CheckCircle2 className="w-4 h-4 text-saffron" />
              ) : (
                <Copy className="w-4 h-4 text-gold" />
              )}
            </Button>
          </div>
        </div>

        <div className="bg-saffron/10 border border-saffron/20 rounded-lg p-4 mt-4">
          <p className="text-xs text-deep-red font-body">
            <strong>Note:</strong> Please use your order ID as the transfer reference. Your order will be processed once we receive the payment.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
