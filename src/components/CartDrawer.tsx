import type { CartItem } from "@/types";
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (furnitureId: string, quantity: number) => void;
  onRemove: (furnitureId: string) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.furniture.price * item.quantity,
    0,
  );
  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const handleRemove = (item: CartItem) => {
    onRemove(item.furniture.id);
    toast.info(`${item.furniture.name} removed from cart`);
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col p-0">
        <SheetHeader className="space-y-2.5 px-5 py-4 sm:px-6 sm:py-5 border-b border-amber-100 shrink-0">
          <SheetTitle className="flex items-center gap-2 text-xl sm:text-2xl">
            <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />
            Your Cart
            {itemCount > 0 && (
              <span className="text-sm font-normal text-amber-600">
                ({itemCount} {itemCount === 1 ? "item" : "items"})
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-amber-100 rounded-full flex items-center justify-center mb-4">
              <ShoppingBag className="w-8 h-8 sm:w-10 sm:h-10 text-amber-400" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-amber-900 mb-2">
              Your cart is empty
            </h3>
            <p className="text-sm sm:text-base text-amber-700/70 max-w-xs">
              Browse our collection and add some beautiful furniture to your
              cart!
            </p>
            <Button
              onClick={onClose}
              className="mt-6 bg-amber-600 hover:bg-amber-700 h-11 sm:h-10"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            {/* Cart Items - Scrollable */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4">
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div
                    key={item.furniture.id}
                    className="flex gap-3 sm:gap-4 p-3 bg-amber-50/50 rounded-xl border border-amber-100"
                  >
                    {/* Image */}
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.furniture.image}
                        alt={item.furniture.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-amber-900 text-sm sm:text-base line-clamp-1">
                          {item.furniture.name}
                        </h4>
                        <button
                          onClick={() => handleRemove(item)}
                          className="text-amber-400 hover:text-rose-500 transition-colors p-1 -mr-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs sm:text-sm text-amber-600 mb-2">
                        ${item.furniture.price.toLocaleString()} each
                      </p>

                      <div className="flex items-center justify-between">
                        {/* Quantity */}
                        <div className="flex items-center border border-amber-200 rounded-lg bg-white">
                          <button
                            onClick={() =>
                              onUpdateQuantity(
                                item.furniture.id,
                                item.quantity - 1,
                              )
                            }
                            className="p-2 sm:p-1.5 hover:bg-amber-50 rounded-l-lg transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              onUpdateQuantity(
                                item.furniture.id,
                                item.quantity + 1,
                              )
                            }
                            className="p-2 sm:p-1.5 hover:bg-amber-50 rounded-r-lg transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Subtotal */}
                        <span className="font-semibold text-amber-900 text-sm sm:text-base">
                          $
                          {(
                            item.furniture.price * item.quantity
                          ).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary - Fixed Footer */}
            <div className="border-t border-amber-100 px-5 sm:px-6 py-4 space-y-3 shrink-0 bg-white">
              <div className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-amber-700">Subtotal</span>
                  <span className="font-medium text-amber-900">
                    ${total.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-amber-700">Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-amber-900">Total</span>
                  <span className="text-amber-900">
                    ${total.toLocaleString()}
                  </span>
                </div>
              </div>

              <Button
                onClick={onCheckout}
                className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-lg h-12 sm:h-14 text-base sm:text-lg"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>

              <Button
                variant="outline"
                onClick={onClose}
                className="w-full border-amber-200 text-amber-700 hover:bg-amber-50 h-11 sm:h-10"
              >
                Continue Shopping
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
