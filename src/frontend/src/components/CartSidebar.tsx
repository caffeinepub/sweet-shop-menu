import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import ShoppingCart from './ShoppingCart';

interface CartSidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CartSidebar({ open, onOpenChange }: CartSidebarProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col p-0">
        <SheetHeader className="px-4 py-6 border-b border-gold/20">
          <SheetTitle className="text-2xl font-display text-deep-red">
            Your Cart
          </SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-hidden">
          <ShoppingCart />
        </div>
      </SheetContent>
    </Sheet>
  );
}
