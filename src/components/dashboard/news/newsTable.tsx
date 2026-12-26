
"use client";

import { AdminNewsItem } from "./newsArticles";



interface NewsTableProps {
  news: AdminNewsItem[];
  onView: (item: AdminNewsItem) => void;
  onEdit: (item: AdminNewsItem) => void;
  onDelete: (item: AdminNewsItem) => void;
}

const categoryStyle: Record<string, string> = {
  Inspiration: "bg-purple-50 text-purple-700",
  Productivity: "bg-green-50 text-green-700",
  Culture: "bg-orange-50 text-orange-700",
};

const statusStyle = {
  Published: {
    badge: "bg-green-50 text-green-700",
    dot: "bg-green-500",
  },
  Draft: {
    badge: "bg-gray-100 text-gray-700",
    dot: "bg-orange-400",
  },
  Archived: {
    badge: "bg-slate-100 text-slate-600",
    dot: "bg-slate-400",
  },
};

function formatViews(value: number) {
  return value >= 1000
    ? `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
    : String(value);
}

export default function NewsTable({
  news,
  onView,
  onEdit,
  onDelete,
}: NewsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1050px] text-left">

        <thead className="bg-slate-50">
          <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            <th className="px-5 py-4">Article</th>
            <th className="px-4 py-4">Category</th>
            <th className="px-4 py-4">Author</th>
            <th className="px-4 py-4">Status</th>
            <th className="px-4 py-4">Read Time</th>
            <th className="px-4 py-4">Date</th>
            <th className="px-4 py-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">

          {news.map((item) => {
            const status = statusStyle[item.status];

            return (
              <tr
                key={item.id}
                className="transition hover:bg-slate-50/70"
              >
                {/* Article */}
                <td className="max-w-[340px] px-5 py-4">
                  <div className="flex items-center gap-3">

                    <img
                      src={item.image || "/placeholder.png"}
                      alt={item.title}
                      className="h-12 w-16 shrink-0 rounded-lg border border-gray-100 object-cover"
                    />

                    <div className="min-w-0">
                      <p className="line-clamp-2 text-sm font-semibold text-gray-800">
                        {item.title}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        ID: #{item.id}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="px-4 py-4">
                  <span
                    className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${
                      categoryStyle[item.category] ??
                      "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {item.category}
                  </span>
                </td>

                {/* Author */}
                <td className="px-4 py-4">
                  <span className="text-sm text-gray-600">
                    {item.author}
                  </span>
                </td>

                {/* Status */}
                <td className="px-4 py-4">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold ${status.badge}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                    />
                    {item.status}
                  </span>
                </td>

                {/* Read Time */}
                <td className="px-4 py-4">
                  <span className="whitespace-nowrap text-sm text-gray-600">
                    {item.readTime}
                  </span>
                </td>

                {/* Date */}
                <td className="px-4 py-4">
                  <span className="whitespace-nowrap text-sm text-gray-600">
                    {item.date}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-4 py-4">
                  <div className="flex items-center justify-center gap-1">

                    <button
                      type="button"
                      title="View Article"
                      onClick={() => onView(item)}
                      className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600 cursor-pointer"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
                        />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>

                    <button
                      type="button"
                      title="Edit Article"
                      onClick={() => onEdit(item)}
                      className="rounded-lg p-2 text-gray-500 transition hover:bg-amber-50 hover:text-amber-600 cursor-pointer"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z"
                        />
                      </svg>
                    </button>

                    <button
                      type="button"
                      title="Delete Article"
                      onClick={() => onDelete(item)}
                      className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    >
                      <svg
                        className="h-4 w-4"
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
                    </button>

                  </div>
                </td>
              </tr>
            );
          })}

          {news.length === 0 && (
            <tr>
              <td
                colSpan={8}
                className="px-5 py-16 text-center"
              >
                <div className="flex flex-col items-center gap-2">
                  <span className="text-3xl">📰</span>

                  <p className="text-sm font-semibold text-gray-700">
                    No news articles found
                  </p>

                  <p className="text-xs text-gray-400">
                    Try changing your search or filters.
                  </p>
                </div>
              </td>
            </tr>
          )}

        </tbody>
      </table>
    </div>
  );
}
