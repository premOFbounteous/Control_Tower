// src/components/CategorySidebar.tsx
import type { SidebarCategory } from '../data/types';
import { ChartBarIcon } from '@heroicons/react/24/outline';
import type { ViewMode } from '../pages/AddMetricsPage'; // Naya type

const getIcon = (id: string) => {
  if (id === 'metrics') return <span className="text-xl font-bold">#</span>;
  return <ChartBarIcon className="h-5 w-5" />;
};

interface CategorySidebarProps {
  categories: SidebarCategory[];
  activeView: ViewMode; // 'activeCategory' se 'activeView'
  onSelectCategory: (id: string) => void;
}

export default function CategorySidebar({
  categories,
  activeView,
  onSelectCategory,
}: CategorySidebarProps) {
  
  const getDescription = (id: string) => {
    if (id === 'metrics') return 'Pre-selected and ready to use.';
    return 'Showing all available metrics grouped by standard.';
  };

  return (
    <aside className="w-80 flex-shrink-0 bg-gray-50 p-4 pt-10 overflow-y-auto">
      <nav className="space-y-2">
        {categories.map((category) => {
          // Logic update hua
          const isActive = category.id === activeView;
          
          const getCountDisplay = (count: number) => {
            if (category.id === 'metrics') return '180'; 
            if (count === 0) return '00';
            return count;
          };
          
          return (
            <a
              key={category.id}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory(category.id);
              }}
              className={`
                relative flex w-full items-start gap-4 rounded-md p-3
                ${
                  isActive
                    ? 'bg-gray-900 text-white' 
                    : 'text-gray-700 hover:bg-gray-100'
                }
              `}
            >
              <div className={`flex-shrink-0 pt-0.5 ${isActive ? 'text-white' : 'text-gray-600'}`}>
                {getIcon(category.id)}
              </div>
              <div className="flex-1">
                <span className={`text-sm font-bold ${isActive ? 'text-white' : 'text-gray-800'}`}>
                  {category.name}
                </span>
                <p className={`mt-1 text-sm ${isActive ? 'text-gray-200' : 'text-gray-600'}`}>
                  {getDescription(category.id)}
                </p>
              </div>
              <span className={`flex-shrink-0 text-sm font-bold ${isActive ? 'text-white' : 'text-gray-800'}`}>
                {getCountDisplay(category.count)}
              </span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}