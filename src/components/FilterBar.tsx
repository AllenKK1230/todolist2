import { List, Circle, CheckCircle } from 'lucide-react';
import type { FilterType } from '@/types';
import { useTodoStore } from '@/store/todoStore';

const filterOptions: { value: FilterType; label: string; icon: typeof List }[] = [
  { value: 'all', label: '全部', icon: List },
  { value: 'active', label: '待办', icon: Circle },
  { value: 'completed', label: '已完成', icon: CheckCircle },
];

export const FilterBar = () => {
  const { filter, setFilter } = useTodoStore();

  return (
    <div className="flex gap-2 p-2 bg-gray-100 rounded-xl">
      {filterOptions.map((option) => {
        const Icon = option.icon;
        const isActive = filter === option.value;
        return (
          <button
            key={option.value}
            onClick={() => setFilter(option.value)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              isActive
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="font-medium">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
};
