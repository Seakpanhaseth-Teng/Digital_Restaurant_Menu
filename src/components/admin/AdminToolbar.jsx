export default function AdminToolbar({ onAddItem }) {
  return (
    <div className="mb-6 px-4">
      <button
        onClick={onAddItem}
        className="w-full rounded-xl bg-black px-4 py-3 font-medium text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-black"
      >
        Add New Item
      </button>
    </div>
  );
}