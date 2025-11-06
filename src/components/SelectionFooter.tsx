interface SelectionFooterProps {
  selectedCount: number;
}

export default function SelectionFooter({
  selectedCount,
}: SelectionFooterProps) {
  return (
    <footer className="flex flex-shrink-0 items-center justify-between border-t border-gray-200 bg-white p-4">
      <span className="text-sm font-medium text-gray-700">
        {selectedCount} Metrics got selected
      </span>
      <div className="flex items-center gap-3">
        <button className="rounded-md bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-800 shadow-sm hover:bg-gray-200">
          Cancel
        </button>
        <button className="rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gray-700">
          Preview
        </button>
      </div>
    </footer>
  );
}