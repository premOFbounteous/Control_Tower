// src/components/PolicyItem.tsx
import React from 'react';
import type { Policy } from '../data/types';

interface PolicyItemProps {
  policy: Policy;
  isSelected: boolean;
  onToggle: (id: string) => void;
}

export default function PolicyItem({
  policy,
  isSelected,
  onToggle,
}: PolicyItemProps) {
  return (
    <label
      htmlFor={policy.id}
      className="flex cursor-pointer items-start gap-3 rounded-md p-2 hover:bg-gray-50"
    >
      <input
        id={policy.id}
        type="checkbox"
        checked={isSelected}
        onChange={() => onToggle(policy.id)}
        className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500"
      />
      <span className="flex-1 text-sm text-gray-800">{policy.text}</span>
    </label>
  );
}