import { useState, useMemo, useEffect, useRef, useCallback } from "react";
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

  const activeModalRef = useRef<string | null>(null);

  const openModal = useCallback((modalName: string) => {
    if (activeModalRef.current) return;
    activeModalRef.current = modalName;
    window.history.pushState({ modal: modalName }, "");
  }, []);

  const closeModal = useCallback((setter: (open: boolean) => void) => {
    activeModalRef.current = null;
    setter(false);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      if (activeModalRef.current) {
        const modal = activeModalRef.current;
        activeModalRef.current = null;
        if (modal === "product") setIsProductModalOpen(false);
        if (modal === "cart") setIsCartOpen(false);
        if (modal === "order") setIsOrderModalOpen(false);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (isProductModalOpen) openModal("product");
  }, [isProductModalOpen, openModal]);

  useEffect(() => {
    if (isCartOpen) openModal("cart");
  }, [isCartOpen, openModal]);

  useEffect(() => {
    if (isOrderModalOpen) openModal("order");
  }, [isOrderModalOpen, openModal]);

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
    closeModal(setIsCartOpen);
    setTimeout(() => {
      setIsOrderModalOpen(true);
    }, 100);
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
    closeModal(setIsOrderModalOpen);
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
        onClose={() => closeModal(setIsProductModalOpen)}
        onAddToCart={handleAddToCart}
        isInCart={selectedProduct ? cart.isInCart(selectedProduct.id) : false}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => closeModal(setIsCartOpen)}
        cartItems={cart.cartItems}
        onUpdateQuantity={cart.updateQuantity}
        onRemove={cart.removeFromCart}
        onCheckout={handleCheckout}
      />

      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => closeModal(setIsOrderModalOpen)}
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
