import { useState } from 'react';
import { useFurnitureStore } from '@/hooks/useFurnitureStore';
import { AdminDashboard } from '@/sections/AdminDashboard';
import { InventoryManager } from '@/sections/InventoryManager';
import { OrderManager } from '@/sections/OrderManager';
import { Shield, LayoutDashboard, Package, ShoppingBag, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

type AdminTab = 'dashboard' | 'inventory' | 'orders';

interface AdminViewProps {
  store: ReturnType<typeof useFurnitureStore>;
}

export function AdminView({ store }: AdminViewProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  // Simple password protection (in production, use proper authentication)
  const handleLogin = () => {
    if (password === 'admin123') {
      setIsAuthenticated(true);
      toast.success('Welcome to Admin Dashboard');
    } else {
      toast.error('Invalid password');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-2xl border border-amber-100 p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-slate-700 to-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">Admin Login</h1>
              <p className="text-slate-500 mt-2">Enter password to access the dashboard</p>
            </div>

            <div className="space-y-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
              <Button
                onClick={handleLogin}
                className="w-full bg-gradient-to-r from-slate-700 to-slate-900 hover:from-slate-800 hover:to-slate-950 text-white py-6"
              >
                <Shield className="w-5 h-5 mr-2" />
                Access Dashboard
              </Button>
            </div>

            <p className="text-center text-xs text-slate-400 mt-6">
              Default password: admin123
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white flex flex-col">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg">LuxeLiving</h1>
              <p className="text-xs text-white/60">Admin Panel</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === 'dashboard'
                ? 'bg-white/10 text-white'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('inventory')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === 'inventory'
                ? 'bg-white/10 text-white'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <Package className="w-5 h-5" />
            Inventory
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === 'orders'
                ? 'bg-white/10 text-white'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            Orders
            {store.getPendingOrders().length > 0 && (
              <span className="ml-auto w-5 h-5 bg-rose-500 rounded-full text-xs flex items-center justify-center">
                {store.getPendingOrders().length}
              </span>
            )}
          </button>
        </nav>

        <div className="p-4 border-t border-white/10">
          <Button
            variant="ghost"
            onClick={() => setIsAuthenticated(false)}
            className="w-full text-white/60 hover:text-white hover:bg-white/10"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-slate-50">
        {activeTab === 'dashboard' && (
          <AdminDashboard 
            store={store} 
            onNavigate={setActiveTab}
          />
        )}
        {activeTab === 'inventory' && (
          <InventoryManager 
            furniture={store.furniture}
            onAdd={store.addFurniture}
            onUpdate={store.updateFurniture}
            onDelete={store.deleteFurniture}
          />
        )}
        {activeTab === 'orders' && (
          <OrderManager 
            orders={store.orders}
            onUpdate={store.updateOrder}
            onDelete={store.deleteOrder}
          />
        )}
      </main>
    </div>
  );
}
