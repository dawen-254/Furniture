import { useState } from 'react';
import type { CartItem } from '@/types';
import { User, Phone, Mail, MapPin, MessageSquare, Send, Package, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  totalAmount: number;
  onSubmit: (data: {
    customerName: string;
    customerPhone: string;
    customerEmail?: string;
    customerAddress: string;
    notes?: string;
  }) => void;
}

export function OrderModal({ isOpen, onClose, cartItems, totalAmount, onSubmit }: OrderModalProps) {
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    customerAddress: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.customerName.trim()) {
      toast.error('Please enter your name');
      return;
    }
    if (!formData.customerPhone.trim()) {
      toast.error('Please enter your phone number');
      return;
    }
    if (!formData.customerAddress.trim()) {
      toast.error('Please enter your delivery address');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onSubmit({
      customerName: formData.customerName,
      customerPhone: formData.customerPhone,
      customerEmail: formData.customerEmail || undefined,
      customerAddress: formData.customerAddress,
      notes: formData.notes || undefined,
    });
    
    // Reset form
    setFormData({
      customerName: '',
      customerPhone: '',
      customerEmail: '',
      customerAddress: '',
      notes: '',
    });
    setIsSubmitting(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden p-0 gap-0">
        <DialogHeader className="p-6 pb-4 border-b border-amber-100">
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Package className="w-6 h-6 text-amber-600" />
            Complete Your Order
          </DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-5 h-full">
          {/* Order Summary */}
          <div className="md:col-span-2 bg-amber-50/50 p-6 border-r border-amber-100">
            <h3 className="font-semibold text-amber-900 mb-4">Order Summary</h3>
            
            <ScrollArea className="h-[200px] md:h-[300px]">
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div key={item.furniture.id} className="flex gap-3">
                    <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.furniture.image}
                        alt={item.furniture.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-amber-900 line-clamp-1">
                        {item.furniture.name}
                      </p>
                      <p className="text-xs text-amber-600">
                        ${item.furniture.price.toLocaleString()} x {item.quantity}
                      </p>
                      <p className="text-sm font-semibold text-amber-900">
                        ${(item.furniture.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <Separator className="my-4" />

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-amber-700">Subtotal</span>
                <span className="font-medium text-amber-900">${totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-amber-700">Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span className="text-amber-900">Total</span>
                <span className="text-amber-900">${totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-100">
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-green-800">WhatsApp Integration</p>
                  <p className="text-xs text-green-700 mt-1">
                    Your order will be sent directly to the store owner via WhatsApp for quick confirmation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-3 p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name" className="flex items-center gap-2 text-amber-900">
                  <User className="w-4 h-4" />
                  Full Name *
                </Label>
                <Input
                  id="name"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  placeholder="Enter your full name"
                  className="mt-1.5 border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="flex items-center gap-2 text-amber-900">
                  <Phone className="w-4 h-4" />
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.customerPhone}
                  onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                  placeholder="e.g., +1 234 567 8900"
                  className="mt-1.5 border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                />
              </div>

              <div>
                <Label htmlFor="email" className="flex items-center gap-2 text-amber-900">
                  <Mail className="w-4 h-4" />
                  Email (Optional)
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.customerEmail}
                  onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                  placeholder="your@email.com"
                  className="mt-1.5 border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                />
              </div>

              <div>
                <Label htmlFor="address" className="flex items-center gap-2 text-amber-900">
                  <MapPin className="w-4 h-4" />
                  Delivery Address *
                </Label>
                <Textarea
                  id="address"
                  value={formData.customerAddress}
                  onChange={(e) => setFormData({ ...formData, customerAddress: e.target.value })}
                  placeholder="Enter your complete delivery address"
                  className="mt-1.5 border-amber-200 focus:border-amber-400 focus:ring-amber-400 min-h-[80px]"
                />
              </div>

              <div>
                <Label htmlFor="notes" className="flex items-center gap-2 text-amber-900">
                  <MessageSquare className="w-4 h-4" />
                  Additional Notes (Optional)
                </Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Any special instructions or requests..."
                  className="mt-1.5 border-amber-200 focus:border-amber-400 focus:ring-amber-400 min-h-[60px]"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="flex-1 border-amber-200 text-amber-700 hover:bg-amber-50"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-lg"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      Place Order
                    </span>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
