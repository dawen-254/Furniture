import { Store, Shield } from 'lucide-react';
import type { ViewMode } from '@/types';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface ModeToggleProps {
  viewMode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export function ModeToggle({ viewMode, onChange }: ModeToggleProps) {
  return (
    <TooltipProvider>
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg border border-amber-200/50 p-1.5">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={viewMode === 'customer' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onChange('customer')}
              className={`rounded-full transition-all duration-300 ${
                viewMode === 'customer'
                  ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md'
                  : 'text-amber-700 hover:text-amber-900 hover:bg-amber-100'
              }`}
            >
              <Store className="w-4 h-4 mr-1.5" />
              Shop
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Customer View</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={viewMode === 'admin' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onChange('admin')}
              className={`rounded-full transition-all duration-300 ${
                viewMode === 'admin'
                  ? 'bg-gradient-to-r from-slate-700 to-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Shield className="w-4 h-4 mr-1.5" />
              Admin
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Admin Dashboard</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
