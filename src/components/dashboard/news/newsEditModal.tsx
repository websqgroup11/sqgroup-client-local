
"use client";

import { useState } from "react";
import { AdminNewsItem } from "./newsArticles";


interface Props {
  news: AdminNewsItem | null;
  categories: string[];
  onClose: () => void;
  onSave: (values: Partial<AdminNewsItem>) => void;
}

export default function NewsEditModal({
  news,
  categories,
  onClose,
  onSave,
}: Props) {
  const [title, setTitle] = useState(news?.title ?? "");
  const [category, setCategory] = useState(
    news?.category ?? categories[0] ?? "Inspiration"
  );
  const [author, setAuthor] = useState(news?.author ?? "Admin");
  const [date, setDate] = useState(news?.date ?? "");
  const [readTime, setReadTime] = useState(
    news?.readTime ?? "3 min read"
  );
  const [image, setImage] = useState(news?.image ?? "");
  const [views, setViews] = useState(news?.views ?? 0);
  const [status, setStatus] = useState<AdminNewsItem["status"]>(
    news?.status ?? "Draft"
  );

  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("News title is required.");
      return;
    }

    if (!date.trim()) {
      setError("Publication date is required.");
      return;
    }

    onSave({
      title: title.trim(),
      category,
      author: author.trim() || "Admin",
      date,
      readTime,
      image,
      views: Math.max(0, views),
      status,
    });
  };

  const inputClass =
    "mt-1.5 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              {news ? "Edit News Article" : "Add News Article"}
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Manage article information
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="max-h-[calc(90vh-140px)] space-y-4 overflow-y-auto p-6">

            {/* Title */}
            <div>
              <label className="text-sm font-semibold text-gray-700">
                News Title *
              </label>

              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter news title"
                className={inputClass}
              />
            </div>

            {/* Category and Author */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Category
                </label>

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={inputClass}
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Author
                </label>

                <input
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Author name"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Date and Read Time */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Publication Date *
                </label>

                <input
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="November 14, 2026"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Read Time
                </label>

                <input
                  value={readTime}
                  onChange={(e) => setReadTime(e.target.value)}
                  placeholder="3 min read"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Image */}
            <div>
              <label className="text-sm font-semibold text-gray-700">
                Image Path / URL
              </label>

              <input
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="/assets/news/news-image.jpeg"
                className={inputClass}
              />

              {image && (
                <img
                  src={image}
                  alt="News preview"
                  className="mt-3 h-28 w-40 rounded-lg border object-cover"
                />
              )}
            </div>

            {/* Views and Status */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Views
                </label>

                <input
                  type="number"
                  min={0}
                  value={views}
                  onChange={(e) =>
                    setViews(Math.max(0, Number(e.target.value)))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Status
                </label>

                <select
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as AdminNewsItem["status"])
                  }
                  className={inputClass}
                >
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
            </div>

            {/* Description notice */}
            <div className="rounded-lg bg-blue-50 p-3 text-xs leading-6 text-blue-700">
              Article description is preserved when editing.
              You can connect the full rich-text editor and description
              management API separately.
            </div>

            {error && (
              <p className="text-sm font-medium text-red-600">
                {error}
              </p>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t bg-gray-50 px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              {news ? "Save Changes" : "Create News"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
