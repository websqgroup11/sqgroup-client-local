
"use client";

import { newsData, NewsDescription, NewsItem } from "@/lib/news";
import { useMemo, useState } from "react";
import NewsToolbar from "./newsToolbar";
import NewsTable from "./newsTable";
import NewsDetailsModal from "./newsDetailsModal";
import NewsEditModal from "./newsEditModal";
import NewsDeleteModal from "./newsDeleteModal";


export type NewsStatus = "Published" | "Draft" | "Archived";

export type AdminNewsItem = NewsItem & {
  status: NewsStatus;
};

const initialNews: AdminNewsItem[] = newsData.map((item) => ({
  ...item,
  status: "Published",
}));

const PAGE_SIZE = 5;

export default function NewsArticles() {
  const [news, setNews] = useState<AdminNewsItem[]>(initialNews);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);

  const [selectedNews, setSelectedNews] =
    useState<AdminNewsItem | null>(null);

  const [editingNews, setEditingNews] =
    useState<AdminNewsItem | null>(null);

  const [isAdding, setIsAdding] = useState(false);

  const [deletingNews, setDeletingNews] =
    useState<AdminNewsItem | null>(null);

  const categories = useMemo(
    () => [...new Set(news.map((item) => item.category))],
    [news]
  );

  const counts = useMemo(
    () => ({
      All: news.length,
      Published: news.filter((n) => n.status === "Published").length,
      Draft: news.filter((n) => n.status === "Draft").length,
      Archived: news.filter((n) => n.status === "Archived").length,
    }),
    [news]
  );

  // Search + status + category filtering
  const filteredNews = useMemo(() => {
    const query = search.trim().toLowerCase();

    return news.filter((item) => {
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.author.toLowerCase().includes(query);

      const matchesStatus =
        filter === "All" || item.status === filter;

      const matchesCategory =
        categoryFilter === "All" ||
        item.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [news, search, filter, categoryFilter]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredNews.length / PAGE_SIZE)
  );

  const paginatedNews = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;

    return filteredNews.slice(start, start + PAGE_SIZE);
  }, [filteredNews, currentPage]);

  // Keep current page valid after filtering/deleting
  const safePage = Math.min(currentPage, totalPages);

  const displayedNews = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredNews.slice(start, start + PAGE_SIZE);
  }, [filteredNews, safePage]);

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilter = (value: string) => {
    setFilter(value);
    setCurrentPage(1);
  };

  const handleCategoryFilter = (value: string) => {
    setCategoryFilter(value);
    setCurrentPage(1);
  };

  // Add or update news
  const handleSave = (
    values: Partial<AdminNewsItem>
  ) => {
    if (isAdding) {
      const newItem: AdminNewsItem = {
        id: Math.max(0, ...news.map((n) => n.id)) + 1,
        title: values.title ?? "Untitled News",
        description: values.description ?? [
          {
            type: "paragraph",
            text: "",
          } satisfies NewsDescription,
        ],
        category: values.category ?? "Inspiration",
        date: values.date ?? new Date().toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        }),
        readTime: values.readTime ?? "1 min read",
        views: values.views ?? 0,
        author: values.author ?? "Admin",
        image: values.image ?? "",
        status: values.status ?? "Draft",
      };

      setNews((prev) => [newItem, ...prev]);
      setCurrentPage(1);
    } else if (editingNews) {
      setNews((prev) =>
        prev.map((item) =>
          item.id === editingNews.id
            ? { ...item, ...values }
            : item
        )
      );
    }

    setEditingNews(null);
    setIsAdding(false);
  };

  // Delete news
  const handleDelete = () => {
    if (!deletingNews) return;

    setNews((prev) =>
      prev.filter((item) => item.id !== deletingNews.id)
    );

    setDeletingNews(null);
  };

  // Reset filters
  const handleReset = () => {
    setSearch("");
    setFilter("All");
    setCategoryFilter("All");
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-5">

        {/* Page Heading */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              News Articles
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage and organize all SQ Group news articles.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <span className="text-lg">+</span>
            Add News
          </button>
        </div>

        {/* Main Content */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          {/* Toolbar */}
          <NewsToolbar
            search={search}
            onSearch={handleSearch}
            filter={filter}
            onFilter={handleFilter}
            categoryFilter={categoryFilter}
            onCategoryFilter={handleCategoryFilter}
            categories={categories}
            counts={counts}
            onReset={handleReset}
          />

          {/* Table */}
          <NewsTable
            news={displayedNews}
            onView={setSelectedNews}
            onEdit={(item) => setEditingNews(item)}
            onDelete={setDeletingNews}
          />

          {/* Pagination */}
          <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-800">
                {filteredNews.length === 0
                  ? 0
                  : (safePage - 1) * PAGE_SIZE + 1}
              </span>
              {" "}to{" "}
              <span className="font-semibold text-gray-800">
                {Math.min(safePage * PAGE_SIZE, filteredNews.length)}
              </span>
              {" "}of{" "}
              <span className="font-semibold text-gray-800">
                {filteredNews.length}
              </span>
              {" "}articles
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() =>
                  setCurrentPage((prev) => Math.max(1, prev - 1))
                }
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <button
                  type="button"
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`h-9 min-w-9 rounded-lg px-3 text-sm font-medium ${
                    safePage === page
                      ? "bg-violet-600 text-white"
                      : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() =>
                  setCurrentPage((prev) =>
                    Math.min(totalPages, prev + 1)
                  )
                }
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* View Details Modal */}
      {selectedNews && (
        <NewsDetailsModal
          news={selectedNews}
          onClose={() => setSelectedNews(null)}
        />
      )}

      {/* Add / Edit Modal */}
      {(editingNews || isAdding) && (
        <NewsEditModal
          news={editingNews}
          categories={categories}
          onClose={() => {
            setEditingNews(null);
            setIsAdding(false);
          }}
          onSave={handleSave}
        />
      )}

      {/* Delete Confirmation */}
      {deletingNews && (
        <NewsDeleteModal
          news={deletingNews}
          onClose={() => setDeletingNews(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}
