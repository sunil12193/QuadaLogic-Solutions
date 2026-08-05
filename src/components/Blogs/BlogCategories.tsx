"use client";

import { BlogCategory } from "@/types/blog/blog.type";
import { FolderOpen } from "lucide-react";

interface BlogCategoriesProps {
  categories: BlogCategory[];
  selectedCategory?: string;
  onCategoryChange?: (slug: string) => void;
}

export default function BlogCategories({
  categories,
  selectedCategory = "",
  onCategoryChange,
}: BlogCategoriesProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      {/* Heading */}

      <div className="mb-6 flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">
          <FolderOpen className="text-blue-600" size={20} />
        </div>

        <h3 className="text-xl font-bold text-slate-900">
          Categories
        </h3>

      </div>

      {/* Categories */}

      <div className="space-y-3">

        {/* All Blogs */}

        <button
          onClick={() => onCategoryChange?.("")}
          className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all duration-300 ${
            selectedCategory === ""
              ? "border-blue-600 bg-blue-600 text-white"
              : "border-slate-200 hover:border-blue-500 hover:bg-blue-50"
          }`}
        >
          <span className="font-medium">
            All Articles
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs ${
              selectedCategory === ""
                ? "bg-white text-blue-600"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {categories.length}
          </span>
        </button>

        {/* Category List */}

        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange?.(category.slug)}
            className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all duration-300 ${
              selectedCategory === category.slug
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-200 hover:border-blue-500 hover:bg-blue-50"
            }`}
          >
            <span className="font-medium">
              {category.name}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs ${
                selectedCategory === category.slug
                  ? "bg-white text-blue-600"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              →
            </span>
          </button>
        ))}

      </div>

    </div>
  );
}