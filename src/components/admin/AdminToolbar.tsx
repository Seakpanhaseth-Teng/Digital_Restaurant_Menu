export interface AdminToolbarProps {
  onAddItem: () => void;
}

export default function AdminToolbar({ onAddItem }: AdminToolbarProps) {
  return (
    <div className="mb-6 px-4">
      <button
        onClick={onAddItem}
        className="w-full rounded-xl bg-brand-600 px-4 py-3 font-medium text-white transition-all hover:bg-brand-700 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
      >
        Add New Item
      </button>
    </div>
  );
}
