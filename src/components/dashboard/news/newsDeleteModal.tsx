
"use client";

import { AdminNewsItem } from "./newsArticles";


interface Props {
  news: AdminNewsItem;
  onClose: () => void;
  onConfirm: () => void;
}

export default function NewsDeleteModal({
  news,
  onClose,
  onConfirm,
}: Props) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3"
            />
          </svg>
        </div>

        <h2 className="mt-4 text-center text-lg font-bold text-gray-900">
          Delete News Article?
        </h2>

        <p className="mt-2 text-center text-sm leading-6 text-gray-500">
          Are you sure you want to delete this article?
          This action cannot be undone.
        </p>

        <div className="mt-4 rounded-lg bg-gray-50 p-3">
          <p className="line-clamp-2 text-center text-sm font-semibold text-gray-700">
            {news.title}
          </p>
        </div>

        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
}
