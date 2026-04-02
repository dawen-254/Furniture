export interface Furniture {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: 'sofa' | 'armchair' | 'bed' | 'shelf' | 'table' | 'other';
  image: string;
  images?: string[];
  inStock: boolean;
  stockQuantity: number;
  dimensions?: string;
  material?: string;
  color?: string;
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  furnitureId: string;
  furniture: Furniture;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerAddress: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  furniture: Furniture;
  quantity: number;
}

export type ViewMode = 'customer' | 'admin';
