import { type Risk } from '../data/types';

interface RiskItemProps {
  risk: Risk;
  isSelected: boolean;
  onToggle: (id: string) => void;
}

export default function RiskItem({
  risk,
  isSelected,
  onToggle,
}: RiskItemProps) {
  return (
    <label
      htmlFor={risk.id}
      className="flex cursor-pointer items-start gap-3 rounded-md p-2 hover:bg-gray-50"
    >
      <input
        id={risk.id}
        type="checkbox"
        checked={isSelected}
        onChange={() => onToggle(risk.id)}
        className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500"
      />
      <span className="flex-1 text-sm text-gray-800">{risk.text}</span>
    </label>
  );
}