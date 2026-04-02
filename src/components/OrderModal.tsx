import { useState } from "react";
import type { CartItem } from "@/types";
import {
  User,
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Package,
  Check,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";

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

export function OrderModal({
  isOpen,
  onClose,
  cartItems,
  totalAmount,
  onSubmit,
}: OrderModalProps) {
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    customerAddress: "",
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showOrderSummary, setShowOrderSummary] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.customerName.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (!formData.customerPhone.trim()) {
      toast.error("Please enter your phone number");
      return;
    }
    if (!formData.customerAddress.trim()) {
      toast.error("Please enter your delivery address");
      return;
    }

    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    onSubmit({
      customerName: formData.customerName,
      customerPhone: formData.customerPhone,
      customerEmail: formData.customerEmail || undefined,
      customerAddress: formData.customerAddress,
      notes: formData.notes || undefined,
    });

    setFormData({
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      customerAddress: "",
      notes: "",
    });
    setIsSubmitting(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[calc(100%-1rem)] sm:max-w-2xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden p-0 gap-0 rounded-xl sm:rounded-lg">
        <DialogHeader className="p-4 sm:p-6 pb-3 sm:pb-4 border-b border-amber-100 shrink-0">
          <DialogTitle className="flex items-center gap-2 text-xl sm:text-2xl">
            <Package className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />
            Complete Your Order
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="flex-1 max-h-[calc(95vh-80px)] sm:max-h-[calc(90vh-80px)]">
          <div className="p-4 sm:p-6">
            {/* Mobile Order Summary Toggle */}
            <div className="md:hidden mb-4">
              <button
                onClick={() => setShowOrderSummary(!showOrderSummary)}
                className="w-full flex items-center justify-between p-3 bg-amber-50 rounded-xl border border-amber-100"
              >
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-amber-600" />
                  <span className="font-medium text-amber-900 text-sm">
                    Order Summary ({cartItems.length}{" "}
                    {cartItems.length === 1 ? "item" : "items"}) - $
                    {totalAmount.toLocaleString()}
                  </span>
                </div>
                {showOrderSummary ? (
                  <ChevronUp className="w-4 h-4 text-amber-600" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-amber-600" />
                )}
              </button>

              {showOrderSummary && (
                <div className="mt-2 bg-amber-50/50 rounded-xl border border-amber-100 p-4 space-y-3">
                  {cartItems.map((item) => (
                    <div key={item.furniture.id} className="flex gap-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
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
                          ${item.furniture.price.toLocaleString()} x{" "}
                          {item.quantity}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-amber-900">
                        $
                        {(
                          item.furniture.price * item.quantity
                        ).toLocaleString()}
                      </p>
                    </div>
                  ))}
                  <Separator />
                  <div className="flex justify-between text-sm">
                    <span className="text-amber-700">Subtotal</span>
                    <span className="font-medium text-amber-900">
                      ${totalAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-amber-700">Shipping</span>
                    <span className="font-medium text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-base font-bold">
                    <span className="text-amber-900">Total</span>
                    <span className="text-amber-900">
                      ${totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-5 gap-4 md:gap-0">
              {/* Order Summary - Desktop */}
              <div className="hidden md:block md:col-span-2 bg-amber-50/50 p-6 border-r border-amber-100">
                <h3 className="font-semibold text-amber-900 mb-4">
                  Order Summary
                </h3>

                <ScrollArea className="h-[300px]">
                  <div className="space-y-3 pr-3">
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
                            ${item.furniture.price.toLocaleString()} x{" "}
                            {item.quantity}
                          </p>
                          <p className="text-sm font-semibold text-amber-900">
                            $
                            {(
                              item.furniture.price * item.quantity
                            ).toLocaleString()}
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
                    <span className="font-medium text-amber-900">
                      ${totalAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-amber-700">Shipping</span>
                    <span className="font-medium text-green-600">Free</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-amber-900">Total</span>
                    <span className="text-amber-900">
                      ${totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-100">
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-green-800">
                        WhatsApp Integration
                      </p>
                      <p className="text-xs text-green-700 mt-1">
                        Your order will be sent directly to the store owner via
                        WhatsApp for quick confirmation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="md:col-span-3 md:p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label
                      htmlFor="name"
                      className="flex items-center gap-2 text-amber-900 text-sm sm:text-base"
                    >
                      <User className="w-4 h-4" />
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      value={formData.customerName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          customerName: e.target.value,
                        })
                      }
                      placeholder="Enter your full name"
                      className="mt-1.5 border-amber-200 focus:border-amber-400 focus:ring-amber-400 h-11 sm:h-10"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="phone"
                      className="flex items-center gap-2 text-amber-900 text-sm sm:text-base"
                    >
                      <Phone className="w-4 h-4" />
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.customerPhone}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          customerPhone: e.target.value,
                        })
                      }
                      placeholder="e.g., +254 712 345 678"
                      className="mt-1.5 border-amber-200 focus:border-amber-400 focus:ring-amber-400 h-11 sm:h-10"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="email"
                      className="flex items-center gap-2 text-amber-900 text-sm sm:text-base"
                    >
                      <Mail className="w-4 h-4" />
                      Email (Optional)
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.customerEmail}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          customerEmail: e.target.value,
                        })
                      }
                      placeholder="your@email.com"
                      className="mt-1.5 border-amber-200 focus:border-amber-400 focus:ring-amber-400 h-11 sm:h-10"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="address"
                      className="flex items-center gap-2 text-amber-900 text-sm sm:text-base"
                    >
                      <MapPin className="w-4 h-4" />
                      Delivery Address *
                    </Label>
                    <Textarea
                      id="address"
                      value={formData.customerAddress}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          customerAddress: e.target.value,
                        })
                      }
                      placeholder="Enter your complete delivery address"
                      className="mt-1.5 border-amber-200 focus:border-amber-400 focus:ring-amber-400 min-h-[80px]"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="notes"
                      className="flex items-center gap-2 text-amber-900 text-sm sm:text-base"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Additional Notes (Optional)
                    </Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                      placeholder="Any special instructions or requests..."
                      className="mt-1.5 border-amber-200 focus:border-amber-400 focus:ring-amber-400 min-h-[60px]"
                    />
                  </div>

                  {/* Mobile WhatsApp notice */}
                  <div className="md:hidden p-3 bg-green-50 rounded-lg border border-green-100">
                    <div className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-green-700">
                        Your order will be sent via WhatsApp for quick
                        confirmation.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2 pb-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={onClose}
                      className="flex-1 border-amber-200 text-amber-700 hover:bg-amber-50 h-12 sm:h-10 text-base sm:text-sm"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-lg h-12 sm:h-10 text-base sm:text-sm"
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
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
