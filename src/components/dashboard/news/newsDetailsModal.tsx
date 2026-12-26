
"use client";

import { AdminNewsItem } from "./newsArticles";

interface Props {
  news: AdminNewsItem;
  onClose: () => void;
}

export default function NewsDetailsModal({
  news,
  onClose,
}: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              News Details
            </h2>
            <p className="text-xs text-gray-400">
              Article ID: #{news.id}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[calc(90vh-75px)] space-y-5 overflow-y-auto p-6">

          <img
            src={news.image || "/placeholder.png"}
            alt={news.title}
            className="h-56 w-full rounded-xl object-cover"
          />

          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-md bg-purple-50 px-3 py-1.5 font-semibold text-purple-700">
              {news.category}
            </span>

            <span className="rounded-md bg-green-50 px-3 py-1.5 font-semibold text-green-700">
              {news.status}
            </span>
          </div>

          <h1 className="text-xl font-bold leading-snug text-gray-900 sm:text-2xl">
            {news.title}
          </h1>

          <div className="flex flex-wrap gap-x-5 gap-y-2 border-y py-3 text-xs text-gray-500">
            <span>Author: {news.author}</span>
            <span>Date: {news.date}</span>
            <span>Views: {news.views.toLocaleString()}</span>
            <span>{news.readTime}</span>
          </div>

          {/* Description */}
          <div className="space-y-4">
            {news.description.map((block, index) => {
              if (block.type === "question") {
                return (
                  <div
                    key={index}
                    className="rounded-lg border-l-4 border-blue-500 bg-blue-50 p-4"
                  >
                    <p className="mb-1 text-xs font-bold uppercase tracking-wide text-blue-700">
                      Question
                    </p>

                    <p className="text-sm font-semibold leading-7 text-gray-800">
                      {block.text}
                    </p>
                  </div>
                );
              }

              if (block.type === "answer") {
                return (
                  <div
                    key={index}
                    className="rounded-lg border-l-4 border-green-500 bg-green-50 p-4"
                  >
                    <p className="mb-1 text-xs font-bold uppercase tracking-wide text-green-700">
                      Answer
                    </p>

                    <p className="text-sm leading-7 text-gray-700">
                      {block.text}
                    </p>
                  </div>
                );
              }

              return (
                <p
                  key={index}
                  className="text-sm leading-8 text-gray-700"
                >
                  {block.text}
                </p>
              );
            })}
          </div>

          <div className="flex justify-end border-t pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
