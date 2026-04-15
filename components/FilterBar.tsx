'use client';

import { FilterType } from '@/types';

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  totalCount: number;
}

export default function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  totalCount,
}: FilterBarProps) {
  const filters: { label: string; value: FilterType; count: number }[] = [
    { label: 'All', value: 'all', count: totalCount },
    { label: 'Active', value: 'active', count: activeCount },
    { label: 'Completed', value: 'completed', count: completedCount },
  ];

  return (
    <div className="flex items-center gap-1 px-6 py-3 bg-gray-50 border-b border-gray-100">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 ${
            filter === f.value
              ? 'bg-indigo-500 text-white shadow-sm'
              : 'text-gray-500 hover:bg-gray-200'
          }`}
        >
          {f.label}
          <span
            className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
              filter === f.value ? 'bg-indigo-400 text-white' : 'bg-gray-200 text-gray-500'
            }`}
          >
            {f.count}
          </span>
        </button>
      ))}
    </div>
  );
}
