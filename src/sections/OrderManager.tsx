import { useState, useMemo } from 'react';
import type { Order } from '@/types';
import { Search, Filter, Phone, Mail, MapPin, MessageSquare, ExternalLink, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';

interface OrderManagerProps {
  orders: Order[];
  onUpdate: (id: string, updates: Partial<Order>) => void;
  onDelete: (id: string) => void;
}

type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

const statusColors: Record<OrderStatus, string> = {
  pending: 'bg-amber-500',
  confirmed: 'bg-blue-500',
  shipped: 'bg-purple-500',
  delivered: 'bg-green-500',
  cancelled: 'bg-gray-500',
};

export function OrderManager({ orders, onUpdate, onDelete }: OrderManagerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const filteredOrders = useMemo(() => {
    return orders
      .filter((order) => {
        const matchesSearch =
          order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.customerPhone.includes(searchQuery);
        const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [orders, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: orders.length,
      pending: orders.filter((o) => o.status === 'pending').length,
      confirmed: orders.filter((o) => o.status === 'confirmed').length,
      shipped: orders.filter((o) => o.status === 'shipped').length,
      delivered: orders.filter((o) => o.status === 'delivered').length,
      cancelled: orders.filter((o) => o.status === 'cancelled').length,
      totalRevenue: orders
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => sum + o.totalAmount, 0),
    };
  }, [orders]);

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    onUpdate(orderId, { status: newStatus });
    toast.success(`Order status updated to ${newStatus}`);
  };

  const handleViewDetail = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailOpen(true);
  };

  const handleDelete = (order: Order) => {
    if (confirm(`Are you sure you want to delete order #${order.id.slice(-6)}?`)) {
      onDelete(order.id);
      toast.success('Order deleted');
    }
  };

  const handleWhatsApp = (order: Order) => {
    const message = formatWhatsAppMessage(order);
    const whatsappNumber = order.customerPhone.replace(/\D/g, '');
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Orders</h1>
        <p className="text-slate-500 mt-1">Manage customer orders and track status</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
        <StatCard label="Total" value={stats.total} color="slate" />
        <StatCard label="Pending" value={stats.pending} color="amber" />
        <StatCard label="Confirmed" value={stats.confirmed} color="blue" />
        <StatCard label="Shipped" value={stats.shipped} color="purple" />
        <StatCard label="Delivered" value={stats.delivered} color="green" />
        <StatCard label="Cancelled" value={stats.cancelled} color="gray" />
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <Input
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as OrderStatus | 'all')}>
          <SelectTrigger className="w-[180px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="shipped">Shipped</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <Card key={order.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-slate-900">#{order.id.slice(-6)}</h3>
                    <Badge className={`${statusColors[order.status]} text-white`}>
                      {order.status}
                    </Badge>
                    <span className="text-sm text-slate-400">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      {order.customerPhone}
                    </span>
                    <span className="font-medium text-slate-900">
                      ${order.totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Select
                    value={order.status}
                    onValueChange={(v) => handleStatusChange(order.id, v as OrderStatus)}
                  >
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="shipped">Shipped</SelectItem>
                      <SelectItem value="delivered">Delivered</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleWhatsApp(order)}
                    className="text-green-600 hover:text-green-700 hover:bg-green-50"
                  >
                    <Phone className="w-4 h-4" />
                  </Button>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleViewDetail(order)}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleDelete(order)}
                    className="text-rose-600 hover:text-rose-700 hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-20">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">No orders found</h3>
          <p className="text-slate-500">Try adjusting your search or filters</p>
        </div>
      )}

      {/* Order Detail Modal */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden p-0 gap-0">
          {selectedOrder && (
            <>
              <DialogHeader className="p-6 pb-4 border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <DialogTitle className="flex items-center gap-2">
                    Order #{selectedOrder.id.slice(-6)}
                    <Badge className={`${statusColors[selectedOrder.status]} text-white`}>
                      {selectedOrder.status}
                    </Badge>
                  </DialogTitle>
                </div>
                <p className="text-sm text-slate-500">
                  Placed on {new Date(selectedOrder.createdAt).toLocaleString()}
                </p>
              </DialogHeader>

              <ScrollArea className="max-h-[60vh]">
                <div className="p-6 space-y-6">
                  {/* Customer Info */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3">Customer Information</h4>
                    <div className="bg-slate-50 rounded-lg p-4 space-y-2">
                      <p className="flex items-center gap-2">
                        <span className="font-medium">Name:</span>
                        {selectedOrder.customerName}
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-slate-400" />
                        {selectedOrder.customerPhone}
                      </p>
                      {selectedOrder.customerEmail && (
                        <p className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-slate-400" />
                          {selectedOrder.customerEmail}
                        </p>
                      )}
                      <p className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-slate-400 mt-0.5" />
                        {selectedOrder.customerAddress}
                      </p>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3">Order Items</h4>
                    <div className="space-y-3">
                      {selectedOrder.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg"
                        >
                          <div className="w-16 h-16 rounded-lg overflow-hidden">
                            <img
                              src={item.furniture.image}
                              alt={item.furniture.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-slate-900">{item.furniture.name}</p>
                            <p className="text-sm text-slate-500">
                              ${item.furniture.price.toLocaleString()} x {item.quantity}
                            </p>
                          </div>
                          <p className="font-semibold text-slate-900">
                            ${(item.furniture.price * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Notes */}
                  {selectedOrder.notes && (
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-3">Notes</h4>
                      <div className="bg-amber-50 rounded-lg p-4">
                        <p className="flex items-start gap-2">
                          <MessageSquare className="w-4 h-4 text-amber-500 mt-0.5" />
                          {selectedOrder.notes}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Total */}
                  <div className="border-t border-slate-100 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-slate-900">Total Amount</span>
                      <span className="text-2xl font-bold text-amber-600">
                        ${selectedOrder.totalAmount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollArea>

              <div className="p-6 border-t border-slate-100 flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setIsDetailOpen(false)}
                  className="flex-1"
                >
                  Close
                </Button>
                <Button
                  onClick={() => handleWhatsApp(selectedOrder)}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Contact Customer
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  const colorClasses: Record<string, string> = {
    slate: 'bg-slate-100 text-slate-800',
    amber: 'bg-amber-100 text-amber-800',
    blue: 'bg-blue-100 text-blue-800',
    purple: 'bg-purple-100 text-purple-800',
    green: 'bg-green-100 text-green-800',
    gray: 'bg-gray-100 text-gray-800',
  };

  return (
    <div className={`${colorClasses[color]} rounded-xl p-4 text-center`}>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm opacity-80">{label}</p>
    </div>
  );
}

function formatWhatsAppMessage(order: Order): string {
  const itemsList = order.items
    .map(item => `• ${item.furniture.name} x${item.quantity}`)
    .join('\n');

  return `Hello ${order.customerName}! 👋\n\n` +
    `Thank you for your order #${order.id.slice(-6)}.\n\n` +
    `*Order Details:*\n` +
    `Status: ${order.status.toUpperCase()}\n` +
    `Total: $${order.totalAmount.toLocaleString()}\n\n` +
    `*Items:*\n${itemsList}\n\n` +
    `We're processing your order and will update you soon. ` +
    `If you have any questions, feel free to ask!`;
}
