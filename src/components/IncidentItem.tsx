// src/components/IncidentItem.tsx
// src/components/IncidentItem.tsx
import type { Incident } from '../data/types';

interface IncidentItemProps {
  incident: Incident;
  isSelected: boolean;
  onToggle: (id: string) => void;
}

export default function IncidentItem({
  incident,
  isSelected,
  onToggle,
}: IncidentItemProps) {
  return (
    <label
      htmlFor={incident.id}
      className="flex cursor-pointer items-start gap-3 rounded-md p-2 hover:bg-gray-50"
    >
      <input
        id={incident.id}
        type="checkbox"
        checked={isSelected}
        onChange={() => onToggle(incident.id)}
        className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500"
      />
      <span className="flex-1 text-sm text-gray-800">{incident.text}</span>
    </label>
  );
}