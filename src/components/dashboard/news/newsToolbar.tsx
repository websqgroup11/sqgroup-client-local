
"use client";

interface NewsToolbarProps {
  search: string;
  onSearch: (value: string) => void;
  filter: string;
  onFilter: (value: string) => void;
  categoryFilter: string;
  onCategoryFilter: (value: string) => void;
  categories: string[];
  counts: Record<string, number>;
  onReset: () => void;
}

const filters = ["All", "Published", "Draft", "Archived"];

export default function NewsToolbar({
  search,
  onSearch,
  filter,
  onFilter,
  categoryFilter,
  onCategoryFilter,
  categories,
  counts,
  onReset,
}: NewsToolbarProps) {
  const hasFilters =
    search !== "" ||
    filter !== "All" ||
    categoryFilter !== "All";

  return (
    <div className="space-y-4 border-b border-gray-100 p-5">

      {/* Status Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onFilter(item)}
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition cursor-pointer bg-blue-300/10 ${
              filter === item
                ? "bg-blue-50 text-blue-700"
                : "text-gray-500 hover:bg-blue-50 hover:text-gray-800"
            }`}
          >
            {item}

            <span
              className={`rounded-md px-1.5 py-0.5 text-xs ${
                filter === item
                  ? "bg-blue-100 text-blue-700"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {counts[item] ?? 0}
            </span>
          </button>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">

        <div className="relative w-full lg:max-w-sm">
          <svg
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" />
            <path
              strokeLinecap="round"
              d="m21 21-4.3-4.3"
            />
          </svg>

          <input
            type="text"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search news by title or author..."
            className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">

          <select
            value={categoryFilter}
            onChange={(e) => onCategoryFilter(e.target.value)}
            className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-blue-500"
          >
            <option value="All">All Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          {hasFilters && (
            <button
              type="button"
              onClick={onReset}
              className="h-10 rounded-lg border border-gray-200 px-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
