import { useState, useMemo } from "react";
import type { Furniture, CartItem } from "@/types";
import { useFurnitureStore } from "@/hooks/useFurnitureStore";
import { useCart } from "@/hooks/useCart";
import { Hero } from "@/sections/Hero";
import { Catalog } from "@/sections/Catalog";
import { ProductModal } from "@/components/ProductModal";
import { CartDrawer } from "@/components/CartDrawer";
import { OrderModal } from "@/components/OrderModal";
import { Footer } from "@/sections/Footer";
import { toast } from "sonner";

interface CustomerViewProps {
  store: ReturnType<typeof useFurnitureStore>;
  cart: ReturnType<typeof useCart>;
}

export function CustomerView({ store, cart }: CustomerViewProps) {
  const [selectedProduct, setSelectedProduct] = useState<Furniture | null>(
    null,
  );
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const featuredProducts = useMemo(() => store.getFeaturedFurniture(), [store]);

  const handleProductClick = (product: Furniture) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleAddToCart = (furniture: Furniture, quantity: number) => {
    cart.addToCart(furniture, quantity);
    toast.success(`Added ${furniture.name} to cart!`, {
      description: `${quantity} item(s) added`,
    });
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsOrderModalOpen(true);
  };

  const handleOrderSubmit = (orderData: {
    customerName: string;
    customerPhone: string;
    customerEmail?: string;
    customerAddress: string;
    notes?: string;
  }) => {
    const order = store.addOrder({
      ...orderData,
      items: cart.cartItems.map((item: CartItem) => ({
        furnitureId: item.furniture.id,
        furniture: item.furniture,
        quantity: item.quantity,
      })),
      totalAmount: cart.getCartTotal(),
      status: "pending",
    });

    // Send to WhatsApp
    const whatsappNumber = "254797537766";
    const message = formatWhatsAppMessage(order, cart.cartItems);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");

    cart.clearCart();
    setIsOrderModalOpen(false);
    toast.success("Order placed successfully!", {
      description: "Redirecting to WhatsApp...",
    });
  };

  return (
    <div className="min-h-screen">
      <Hero
        featuredProducts={featuredProducts}
        onProductClick={handleProductClick}
        cartCount={cart.getCartCount()}
        onCartClick={() => setIsCartOpen(true)}
      />

      <Catalog
        furniture={store.furniture}
        onProductClick={handleProductClick}
        cartCount={cart.getCartCount()}
        onCartClick={() => setIsCartOpen(true)}
      />

      <Footer />

      <ProductModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        onAddToCart={handleAddToCart}
        isInCart={selectedProduct ? cart.isInCart(selectedProduct.id) : false}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart.cartItems}
        onUpdateQuantity={cart.updateQuantity}
        onRemove={cart.removeFromCart}
        onCheckout={handleCheckout}
      />

      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        cartItems={cart.cartItems}
        totalAmount={cart.getCartTotal()}
        onSubmit={handleOrderSubmit}
      />
    </div>
  );
}

function formatWhatsAppMessage(
  order: ReturnType<ReturnType<typeof useFurnitureStore>["addOrder"]>,
  items: CartItem[],
): string {
  const itemsList = items
    .map(
      (item) =>
        `• ${item.furniture.name} x${item.quantity} - $${(item.furniture.price * item.quantity).toLocaleString()}`,
    )
    .join("\n");

  return (
    `🛋️ *New Order from LuxeLiving*\n\n` +
    `📋 *Order ID:* #${order.id.slice(-6)}\n` +
    `👤 *Customer:* ${order.customerName}\n` +
    `📞 *Phone:* ${order.customerPhone}\n` +
    `${order.customerEmail ? `📧 *Email:* ${order.customerEmail}\n` : ""}` +
    `📍 *Address:* ${order.customerAddress}\n\n` +
    `🛍️ *Items:*\n${itemsList}\n\n` +
    `💰 *Total:* $${order.totalAmount.toLocaleString()}\n\n` +
    `${order.notes ? `📝 *Notes:* ${order.notes}\n\n` : ""}` +
    `Please confirm this order. Thank you!`
  );
}
