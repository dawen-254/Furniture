import { useMemo } from 'react';
import { useFurnitureStore } from '@/hooks/useFurnitureStore';
import { 
  Package, 
  ShoppingBag, 
  DollarSign, 
  TrendingUp, 
  ArrowUpRight,
  ArrowDownRight,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface AdminDashboardProps {
  store: ReturnType<typeof useFurnitureStore>;
  onNavigate: (tab: 'dashboard' | 'inventory' | 'orders') => void;
}

export function AdminDashboard({ store, onNavigate }: AdminDashboardProps) {
  const stats = useMemo(() => {
    const totalProducts = store.furniture.length;
    const inStockProducts = store.furniture.filter(f => f.inStock).length;
    const outOfStockProducts = totalProducts - inStockProducts;
    
    const totalOrders = store.orders.length;
    const pendingOrders = store.getPendingOrders().length;
    const confirmedOrders = store.getConfirmedOrders().length;
    
    const totalRevenue = store.orders
      .filter(o => o.status !== 'cancelled')
      .reduce((sum, o) => sum + o.totalAmount, 0);
    
    const inventoryValue = store.furniture
      .filter(f => f.inStock)
      .reduce((sum, f) => sum + (f.price * f.stockQuantity), 0);

    return {
      totalProducts,
      inStockProducts,
      outOfStockProducts,
      totalOrders,
      pendingOrders,
      confirmedOrders,
      totalRevenue,
      inventoryValue,
    };
  }, [store]);

  const recentOrders = useMemo(() => {
    return [...store.orders]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
  }, [store.orders]);

  const lowStockItems = useMemo(() => {
    return store.furniture
      .filter(f => f.inStock && f.stockQuantity <= 3)
      .slice(0, 5);
  }, [store.furniture]);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-1">Welcome back! Here's what's happening with your store.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Products"
          value={stats.totalProducts}
          subtitle={`${stats.inStockProducts} in stock`}
          icon={Package}
          trend={{ value: 12, isPositive: true }}
          color="blue"
          onClick={() => onNavigate('inventory')}
        />
        <StatCard
          title="Total Orders"
          value={stats.totalOrders}
          subtitle={`${stats.pendingOrders} pending`}
          icon={ShoppingBag}
          trend={{ value: 8, isPositive: true }}
          color="amber"
          onClick={() => onNavigate('orders')}
        />
        <StatCard
          title="Total Revenue"
          value={`$${stats.totalRevenue.toLocaleString()}`}
          subtitle="All time"
          icon={DollarSign}
          trend={{ value: 15, isPositive: true }}
          color="green"
        />
        <StatCard
          title="Inventory Value"
          value={`$${stats.inventoryValue.toLocaleString()}`}
          subtitle="Current stock"
          icon={TrendingUp}
          trend={{ value: 5, isPositive: true }}
          color="purple"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-600" />
              Recent Orders
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => onNavigate('orders')}>
              View All
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            {recentOrders.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No orders yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-slate-900">#{order.id.slice(-6)}</p>
                      <p className="text-sm text-slate-500">{order.customerName}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-slate-900">
                        ${order.totalAmount.toLocaleString()}
                      </p>
                      <Badge
                        variant={order.status === 'pending' ? 'default' : 'secondary'}
                        className={
                          order.status === 'pending'
                            ? 'bg-amber-500'
                            : order.status === 'confirmed'
                            ? 'bg-green-500'
                            : 'bg-slate-400'
                        }
                      >
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Low Stock Alert */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-rose-600" />
              Low Stock Alert
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => onNavigate('inventory')}>
              Manage Inventory
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            {lowStockItems.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>All items well stocked!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {lowStockItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-rose-50 rounded-lg border border-rose-100"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 line-clamp-1">{item.name}</p>
                        <p className="text-sm text-slate-500">{item.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${item.stockQuantity <= 1 ? 'text-rose-600' : 'text-amber-600'}`}>
                        {item.stockQuantity} left
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ElementType;
  trend?: { value: number; isPositive: boolean };
  color: 'blue' | 'amber' | 'green' | 'purple';
  onClick?: () => void;
}

function StatCard({ title, value, subtitle, icon: Icon, trend, color, onClick }: StatCardProps) {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    amber: 'from-amber-500 to-orange-500',
    green: 'from-green-500 to-emerald-500',
    purple: 'from-purple-500 to-violet-500',
  };

  return (
    <Card 
      className={`cursor-pointer transition-all hover:shadow-lg ${onClick ? 'hover:-translate-y-1' : ''}`}
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500 mb-1">{title}</p>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
            <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
          </div>
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center shadow-lg`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
        {trend && (
          <div className="flex items-center gap-1 mt-4">
            {trend.isPositive ? (
              <ArrowUpRight className="w-4 h-4 text-green-500" />
            ) : (
              <ArrowDownRight className="w-4 h-4 text-rose-500" />
            )}
            <span className={`text-sm ${trend.isPositive ? 'text-green-600' : 'text-rose-600'}`}>
              {trend.value}%
            </span>
            <span className="text-sm text-slate-400">vs last month</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
