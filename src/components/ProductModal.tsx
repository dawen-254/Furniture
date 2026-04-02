import { useState } from 'react';
import type { Furniture } from '@/types';
import { Minus, Plus, ShoppingCart, Check, Package, Ruler, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

interface ProductModalProps {
  product: Furniture | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (furniture: Furniture, quantity: number) => void;
  isInCart: boolean;
}

export function ProductModal({ product, isOpen, onClose, onAddToCart, isInCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAddToCart = () => {
    if (!product.inStock) {
      toast.error('This item is out of stock');
      return;
    }
    onAddToCart(product, quantity);
    setQuantity(1);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 gap-0">
        <DialogHeader className="sr-only">
          <DialogTitle>{product.name}</DialogTitle>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2">
          {/* Image Section */}
          <div className="relative aspect-square md:aspect-auto bg-amber-50">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.featured && (
                <Badge className="bg-amber-500 text-white border-0 px-3 py-1">
                  ⭐ Featured
                </Badge>
              )}
              {discount && (
                <Badge className="bg-rose-500 text-white border-0 px-3 py-1">
                  -{discount}% OFF
                </Badge>
              )}
            </div>

            {!product.inStock && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <Badge className="bg-gray-600 text-white text-xl px-6 py-3">
                  Out of Stock
                </Badge>
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="p-6 lg:p-8 flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div>
                <Badge variant="secondary" className="mb-2 capitalize">
                  {product.category}
                </Badge>
                <h2 className="text-2xl lg:text-3xl font-bold text-amber-900">
                  {product.name}
                </h2>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-amber-900">
                ${product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-amber-400 line-through">
                  ${product.originalPrice.toLocaleString()}
                </span>
              )}
              {discount && (
                <Badge className="bg-green-100 text-green-700 border-0">
                  Save ${(product.originalPrice! - product.price).toLocaleString()}
                </Badge>
              )}
            </div>

            <Separator className="mb-6" />

            {/* Description */}
            <p className="text-amber-800/70 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Specifications */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {product.dimensions && (
                <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
                  <Ruler className="w-5 h-5 text-amber-600 mt-0.5" />
                  <div>
                    <p className="text-sm text-amber-600 font-medium">Dimensions</p>
                    <p className="text-sm text-amber-900">{product.dimensions}</p>
                  </div>
                </div>
              )}
              {product.material && (
                <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
                  <Package className="w-5 h-5 text-amber-600 mt-0.5" />
                  <div>
                    <p className="text-sm text-amber-600 font-medium">Material</p>
                    <p className="text-sm text-amber-900">{product.material}</p>
                  </div>
                </div>
              )}
              {product.color && (
                <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
                  <Palette className="w-5 h-5 text-amber-600 mt-0.5" />
                  <div>
                    <p className="text-sm text-amber-600 font-medium">Color</p>
                    <p className="text-sm text-amber-900">{product.color}</p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
                <div className={`w-5 h-5 rounded-full mt-0.5 flex items-center justify-center ${product.inStock ? 'bg-green-500' : 'bg-gray-400'}`}>
                  <Check className="w-3 h-3 text-white" />
                </div>
                <div>
                  <p className="text-sm text-amber-600 font-medium">Availability</p>
                  <p className="text-sm text-amber-900">
                    {product.inStock ? `${product.stockQuantity} in stock` : 'Out of stock'}
                  </p>
                </div>
              </div>
            </div>

            <Separator className="mb-6" />

            {/* Quantity & Add to Cart */}
            {product.inStock && (
              <div className="mt-auto">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-sm font-medium text-amber-700">Quantity:</span>
                  <div className="flex items-center border border-amber-200 rounded-lg">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      className="rounded-none rounded-l-lg"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-12 text-center font-semibold text-amber-900">
                      {quantity}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                      disabled={quantity >= product.stockQuantity}
                      className="rounded-none rounded-r-lg"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <Button
                  onClick={handleAddToCart}
                  className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-lg hover:shadow-xl transition-all py-6 text-lg"
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {isInCart ? 'Add More to Cart' : 'Add to Cart'}
                </Button>
              </div>
            )}

            {!product.inStock && (
              <Button
                disabled
                className="w-full mt-auto py-6 text-lg"
                variant="secondary"
              >
                Out of Stock
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
