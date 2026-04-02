import { useState, useMemo } from 'react';
import type { Furniture } from '@/types';
import { Search, Filter, ShoppingCart, Grid3X3, LayoutList } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface CatalogProps {
  furniture: Furniture[];
  onProductClick: (product: Furniture) => void;
  cartCount: number;
  onCartClick: () => void;
}

type SortOption = 'newest' | 'price-low' | 'price-high' | 'name';
type ViewType = 'grid' | 'list';

const categories = [
  { value: 'all', label: 'All Items', icon: '✨' },
  { value: 'sofa', label: 'Sofas', icon: '🛋️' },
  { value: 'armchair', label: 'Armchairs', icon: '🪑' },
  { value: 'bed', label: 'Beds', icon: '🛏️' },
  { value: 'shelf', label: 'Shelves', icon: '📚' },
  { value: 'other', label: 'Others', icon: '🏠' },
];

export function Catalog({ furniture, onProductClick, cartCount, onCartClick }: CatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewType, setViewType] = useState<ViewType>('grid');

  const filteredFurniture = useMemo(() => {
    let result = [...furniture];

    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        item =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.color?.toLowerCase().includes(query) ||
          item.material?.toLowerCase().includes(query)
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(item => item.category === selectedCategory);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return result;
  }, [furniture, searchQuery, selectedCategory, sortBy]);

  const inStockCount = filteredFurniture.filter(item => item.inStock).length;

  return (
    <section id="catalog" className="py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="bg-rose-100 text-rose-800 hover:bg-rose-200 border-0 mb-4">
            Our Collection
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-amber-900 to-orange-900 bg-clip-text text-transparent mb-4">
            Explore Our Furniture
          </h2>
          <p className="text-amber-800/70 max-w-2xl mx-auto">
            Browse through our carefully curated collection of premium furniture pieces, 
            designed to elevate every corner of your home.
          </p>
        </div>

        {/* Filters Bar */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-amber-100 p-4 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400" />
              <Input
                placeholder="Search furniture..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-amber-200 focus:border-amber-400 focus:ring-amber-400"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
              {categories.map((cat) => (
                <Button
                  key={cat.value}
                  variant={selectedCategory === cat.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(cat.value)}
                  className={cn(
                    'whitespace-nowrap transition-all',
                    selectedCategory === cat.value
                      ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white'
                      : 'border-amber-200 text-amber-700 hover:bg-amber-50'
                  )}
                >
                  <span className="mr-1">{cat.icon}</span>
                  {cat.label}
                </Button>
              ))}
            </div>

            {/* Sort & View */}
            <div className="flex gap-2">
              <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                <SelectTrigger className="w-[140px] border-amber-200">
                  <Filter className="w-4 h-4 mr-2 text-amber-500" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="name">Name A-Z</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex border border-amber-200 rounded-md overflow-hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setViewType('grid')}
                  className={cn(
                    'rounded-none',
                    viewType === 'grid' ? 'bg-amber-100 text-amber-800' : 'text-amber-600'
                  )}
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setViewType('list')}
                  className={cn(
                    'rounded-none',
                    viewType === 'list' ? 'bg-amber-100 text-amber-800' : 'text-amber-600'
                  )}
                >
                  <LayoutList className="w-4 h-4" />
                </Button>
              </div>

              <Button
                variant="outline"
                onClick={onCartClick}
                className="relative border-amber-200 text-amber-700 hover:bg-amber-50"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-gradient-to-r from-amber-600 to-orange-600 text-white text-xs rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-amber-700">
            Showing <span className="font-semibold">{filteredFurniture.length}</span> items
            {selectedCategory !== 'all' && (
              <span> in <span className="font-semibold">
                {categories.find(c => c.value === selectedCategory)?.label}
              </span></span>
            )}
          </p>
          <p className="text-sm text-amber-600">
            {inStockCount} in stock
          </p>
        </div>

        {/* Products Grid/List */}
        {filteredFurniture.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-amber-400" />
            </div>
            <h3 className="text-xl font-semibold text-amber-900 mb-2">No items found</h3>
            <p className="text-amber-700/70">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className={cn(
            viewType === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'flex flex-col gap-4'
          )}>
            {filteredFurniture.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                viewType={viewType}
                onClick={() => onProductClick(item)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

interface ProductCardProps {
  product: Furniture;
  viewType: ViewType;
  onClick: () => void;
}

function ProductCard({ product, viewType, onClick }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  if (viewType === 'list') {
    return (
      <div
        onClick={onClick}
        className="group bg-white rounded-xl shadow-md hover:shadow-xl border border-amber-100 overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1"
      >
        <div className="flex">
          <div className="w-48 h-48 overflow-hidden flex-shrink-0">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <div className="flex-1 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <Badge variant="secondary" className="mb-2 capitalize">
                    {product.category}
                  </Badge>
                  <h3 className="text-xl font-semibold text-amber-900 group-hover:text-orange-700 transition-colors">
                    {product.name}
                  </h3>
                </div>
                {discount && (
                  <Badge className="bg-rose-500 text-white">-{discount}%</Badge>
                )}
              </div>
              <p className="text-amber-700/70 text-sm line-clamp-2 mb-3">
                {product.description}
              </p>
              <div className="flex items-center gap-4 text-sm text-amber-600">
                {product.color && <span>Color: {product.color}</span>}
                {product.dimensions && <span>Size: {product.dimensions.split(',')[0]}</span>}
              </div>
            </div>
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-amber-900">
                  ${product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-amber-500 line-through">
                    ${product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <Badge
                variant={product.inStock ? 'default' : 'secondary'}
                className={product.inStock ? 'bg-green-500' : 'bg-gray-400'}
              >
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </Badge>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-amber-100 overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.featured && (
            <Badge className="bg-amber-500 text-white border-0">
              ⭐ Featured
            </Badge>
          )}
          {discount && (
            <Badge className="bg-rose-500 text-white border-0">
              -{discount}% OFF
            </Badge>
          )}
        </div>

        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge className="bg-gray-600 text-white text-lg px-4 py-2">
              Out of Stock
            </Badge>
          </div>
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <Button className="bg-white text-amber-900 hover:bg-amber-50 shadow-lg">
            View Details
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <Badge variant="secondary" className="capitalize text-xs">
            {product.category}
          </Badge>
          <span className={`text-xs ${product.inStock ? 'text-green-600' : 'text-gray-500'}`}>
            {product.inStock ? `✓ ${product.stockQuantity} in stock` : 'Out of stock'}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-amber-900 mb-2 group-hover:text-orange-700 transition-colors line-clamp-1">
          {product.name}
        </h3>

        <p className="text-amber-700/70 text-sm line-clamp-2 mb-3">
          {product.description}
        </p>

        <div className="flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-amber-900">
              ${product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-amber-400 line-through">
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
