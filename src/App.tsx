import { Routes, Route } from "react-router-dom";
import { useFurnitureStore } from "@/hooks/useFurnitureStore";
import { useCart } from "@/hooks/useCart";
import { CustomerView } from "@/sections/CustomerView";
import { AdminView } from "@/sections/AdminView";
import { Toaster } from "@/components/ui/sonner";

function App() {
  const store = useFurnitureStore();
  const cart = useCart();

  if (!store.isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-amber-800 font-medium">Loading LuxeLiving...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <Routes>
        <Route path="/" element={<CustomerView store={store} cart={cart} />} />
        <Route path="/admin" element={<AdminView store={store} />} />
      </Routes>

      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
