import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { menuData } from '../data/menuData';
import { useAddCustomBox } from '../hooks/useQueries';
import { toast } from 'sonner';
import { Gift, Plus, Minus, ShoppingCart } from 'lucide-react';
import type { CustomBox, SweetsSelection } from '../backend';

interface SelectedSweet {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export default function CustomizeBox() {
  const [selectedSweets, setSelectedSweets] = useState<SelectedSweet[]>([]);
  const [personalizedMessage, setPersonalizedMessage] = useState('');
  const [giftWrapping, setGiftWrapping] = useState(false);
  const addCustomBoxMutation = useAddCustomBox();

  // Get all sweet items from menu data
  const allSweets = menuData
    .filter(cat => cat.id === 'sweets')
    .flatMap(cat => cat.items)
    .map(item => ({
      id: item.id,
      name: item.name,
      price: 250 // Base price per item
    }));

  const handleAddSweet = (sweet: { id: string; name: string; price: number }) => {
    const existing = selectedSweets.find(s => s.id === sweet.id);
    if (existing) {
      setSelectedSweets(selectedSweets.map(s =>
        s.id === sweet.id ? { ...s, quantity: s.quantity + 1 } : s
      ));
    } else {
      setSelectedSweets([...selectedSweets, { ...sweet, quantity: 1 }]);
    }
  };

  const handleRemoveSweet = (sweetId: string) => {
    const existing = selectedSweets.find(s => s.id === sweetId);
    if (existing && existing.quantity > 1) {
      setSelectedSweets(selectedSweets.map(s =>
        s.id === sweetId ? { ...s, quantity: s.quantity - 1 } : s
      ));
    } else {
      setSelectedSweets(selectedSweets.filter(s => s.id !== sweetId));
    }
  };

  const calculateTotal = () => {
    const sweetsTotal = selectedSweets.reduce((sum, sweet) => sum + (sweet.price * sweet.quantity), 0);
    const wrappingCost = giftWrapping ? 50 : 0;
    return sweetsTotal + wrappingCost;
  };

  const handleCreateBox = async () => {
    if (selectedSweets.length === 0) {
      toast.error('Please select at least one sweet');
      return;
    }

    const selections: SweetsSelection[] = selectedSweets.map(sweet => ({
      sweetId: BigInt(sweet.id.charCodeAt(0)), // Simple ID conversion
      quantity: BigInt(sweet.quantity)
    }));

    const customBox: CustomBox = {
      id: BigInt(Date.now()),
      userId: BigInt(1), // Default user ID
      selections,
      personalizedMessage,
      giftWrapping,
      totalPrice: BigInt(calculateTotal())
    };

    try {
      await addCustomBoxMutation.mutateAsync(customBox);
      toast.success('Custom box created successfully!');
      // Reset form
      setSelectedSweets([]);
      setPersonalizedMessage('');
      setGiftWrapping(false);
    } catch (error) {
      toast.error('Failed to create custom box');
    }
  };

  return (
    <section id="customize-box" className="scroll-mt-24">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-deep-red mb-3">
          Customize Your Box
        </h2>
        <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto">
          Create your perfect sweet box with personalized selections
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-saffron via-gold to-terracotta mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sweet Selection */}
        <Card className="lg:col-span-2 border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-deep-red">
              <Gift className="w-5 h-5" />
              Select Your Sweets
            </CardTitle>
            <CardDescription>Choose from our premium collection</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {allSweets.map((sweet) => {
                const selected = selectedSweets.find(s => s.id === sweet.id);
                return (
                  <div
                    key={sweet.id}
                    className="flex items-center justify-between p-4 border-2 rounded-lg hover:border-gold/50 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-deep-red">{sweet.name}</p>
                      <p className="text-sm text-muted-foreground">₹{sweet.price}/box</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {selected ? (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleRemoveSweet(sweet.id)}
                            className="h-8 w-8 p-0"
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <Badge variant="secondary" className="min-w-[2rem] justify-center">
                            {selected.quantity}
                          </Badge>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleAddSweet(sweet)}
                            className="h-8 w-8 p-0"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => handleAddSweet(sweet)}
                          className="bg-gradient-to-r from-saffron to-gold hover:from-gold hover:to-saffron"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Add
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Personalized Message */}
            <div className="space-y-3 mb-6">
              <Label htmlFor="message" className="text-base font-semibold text-deep-red">
                Personalized Message (Optional)
              </Label>
              <Textarea
                id="message"
                placeholder="Add a special message to your gift box..."
                value={personalizedMessage}
                onChange={(e) => setPersonalizedMessage(e.target.value.slice(0, 200))}
                maxLength={200}
                rows={3}
                className="resize-none"
              />
              <p className="text-xs text-muted-foreground text-right">
                {personalizedMessage.length}/200 characters
              </p>
            </div>

            {/* Gift Wrapping */}
            <div className="flex items-center justify-between p-4 border-2 rounded-lg">
              <div>
                <Label htmlFor="gift-wrap" className="text-base font-semibold text-deep-red cursor-pointer">
                  Premium Gift Wrapping
                </Label>
                <p className="text-sm text-muted-foreground">Add elegant gift wrapping (+₹50)</p>
              </div>
              <Switch
                id="gift-wrap"
                checked={giftWrapping}
                onCheckedChange={setGiftWrapping}
              />
            </div>
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card className="border-2 h-fit sticky top-24">
          <CardHeader>
            <CardTitle className="text-deep-red">Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedSweets.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No items selected yet
              </p>
            ) : (
              <>
                <div className="space-y-2">
                  {selectedSweets.map((sweet) => (
                    <div key={sweet.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {sweet.name} x {sweet.quantity}
                      </span>
                      <span className="font-semibold">₹{sweet.price * sweet.quantity}</span>
                    </div>
                  ))}
                </div>
                {giftWrapping && (
                  <div className="flex justify-between text-sm border-t pt-2">
                    <span className="text-muted-foreground">Gift Wrapping</span>
                    <span className="font-semibold">₹50</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold border-t pt-3">
                  <span className="text-deep-red">Total</span>
                  <span className="text-saffron">₹{calculateTotal()}</span>
                </div>
                <Button
                  onClick={handleCreateBox}
                  disabled={addCustomBoxMutation.isPending}
                  className="w-full bg-gradient-to-r from-saffron to-gold hover:from-gold hover:to-saffron text-white"
                >
                  {addCustomBoxMutation.isPending ? (
                    'Creating...'
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Create Custom Box
                    </>
                  )}
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
