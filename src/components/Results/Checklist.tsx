import { useState } from 'react';
import type { ChecklistItem } from '../../types/intake';

interface ChecklistProps {
  items: ChecklistItem[];
}

export default function Checklist({ items: initialItems }: ChecklistProps) {
  const [items, setItems] = useState<ChecklistItem[]>(initialItems);

  const toggleItem = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-white mb-6">Pre-meeting checklist</h2>
      <p className="text-gray-300 mb-4">
        Use this checklist to prepare for your advisory meeting. Check off items as you complete them.
      </p>
      <div className="space-y-3">
        {items.map((item) => (
          <label
            key={item.id}
            className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors border ${
              item.checked ? 'bg-green-900/30 border-green-700' : 'bg-gray-700 hover:bg-gray-600 border-gray-600'
            }`}
          >
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => toggleItem(item.id)}
              className="mt-1 w-5 h-5 text-primary-600 border-gray-500 rounded focus:ring-primary-500 bg-gray-600"
            />
            <span className={`flex-1 ${item.checked ? 'line-through text-gray-500' : 'text-white'}`}>
              {item.text}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

