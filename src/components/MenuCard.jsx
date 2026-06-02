import { useState } from 'react';

const PLACEHOLDER_ICON = (
  <svg className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
  </svg>
);

export default function MenuCard({ item, isAdmin, onEdit, onDelete }) {
  const [imgError, setImgError] = useState(false);

  const showImage = item.image && !imgError;

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md dark:bg-gray-800">
      {showImage ? (
        <img
          src={item.image}
          alt={item.name}
          className="h-40 w-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="flex h-40 w-full items-center justify-center bg-gray-100 dark:bg-gray-700">
          {PLACEHOLDER_ICON}
        </div>
      )}

      <div className="p-4">
        <div className="mb-1 flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 dark:text-white">{item.name}</h3>
          <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300">
            {item.category}
          </span>
        </div>

        <p className="mb-3 line-clamp-2 text-sm text-gray-500 dark:text-gray-400">
          {item.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            ${Number(item.price).toFixed(2)}
          </span>

          {isAdmin && (
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(item)}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/30"
              >
                Edit
              </button>
              <button
                onClick={() => {
                  if (window.confirm('Delete this item?')) {
                    onDelete(item.id);
                  }
                }}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
