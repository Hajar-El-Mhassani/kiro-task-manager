'use client';

interface TaskFilterProps {
  activeFilter: 'all' | 'todo' | 'in_progress' | 'done';
  onFilterChange: (filter: 'all' | 'todo' | 'in_progress' | 'done') => void;
}

export default function TaskFilter({ activeFilter, onFilterChange }: TaskFilterProps) {
  const filters = [
    { value: 'all' as const, label: 'All' },
    { value: 'todo' as const, label: 'To Do' },
    { value: 'in_progress' as const, label: 'In Progress' },
    { value: 'done' as const, label: 'Done' },
  ];

  return (
    <div className="flex gap-2 mb-6 flex-wrap">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            activeFilter === filter.value
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
