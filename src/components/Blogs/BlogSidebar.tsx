"use client";

import { BlogSidebarProps } from "@/types/blog/blog.type";

import BlogSearch from "./BlogSearch";
import BlogCategories from "./BlogCategories";
import RecentPosts from "./RecentPosts";
import Newsletter from "./Newsletter";

export default function BlogSidebar({
    search,
    onSearchChange,
    selectedCategory,
    onCategoryChange,
    newsletterEmail,
    onNewsletterEmailChange,
    onNewsletterSubmit,
    newsletterLoading,
    categories,
    recentPosts,
    popularPosts,
    tags,
}: BlogSidebarProps) {
    return (
        <aside className="space-y-8">

            <BlogSearch
                value={search}
                onChange={onSearchChange}
            />

            <BlogCategories
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={onCategoryChange}
            />

            <RecentPosts
                title="Recent Posts"
                posts={recentPosts}
            />

            {popularPosts && (
                <RecentPosts
                    title="Popular Posts"
                    posts={popularPosts}
                />
            )}

            {tags && tags.length > 0 && (
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h3 className="mb-5 text-xl font-bold text-slate-900">
                        Popular Tags
                    </h3>

                    <div className="flex flex-wrap gap-3">
                        {tags.map((tag) => (
                            <button
                                key={tag.id}
                                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                            >
                                #{tag.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <Newsletter
                email={newsletterEmail}
                onEmailChange={onNewsletterEmailChange}
                onSubmit={onNewsletterSubmit}
                loading={newsletterLoading}
            />

        </aside>
    );
}