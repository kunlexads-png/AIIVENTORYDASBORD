import React from 'react';

interface FilterProps {
  title: string;
  items: string[];
  selectedItem: string;
  onSelectItem: (item: string) => void;
}

const CategoryFilter: React.FC<FilterProps> = ({ title, items, selectedItem, onSelectItem }) => {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-3 text-white">{title}</h2>
      <div className="flex flex-wrap gap-2">
        {items.map(item => (
          <button
            key={item}
            onClick={() => onSelectItem(item)}
            aria-pressed={selectedItem === item}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-800 ${
              selectedItem === item
                ? 'bg-cyan-500 text-white shadow-md'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
