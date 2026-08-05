"use client";

import { useMemo, useState } from "react";

import FeaturedPost from "@/components/Blogs/Featured";
import BlogGrid from "@/components/Blogs/BlogGrid";
import BlogSidebar from "@/components/Blogs/BlogSidebar";
import BlogPagination from "@/components/Blogs/BlogPagination";
import { Blog, BlogCategory, BlogTag } from "@/types/blog/blog.type";
import { blogPageData } from "@/data/blog/blog.dummy";
import Hero from "@/components/Banner/Hero";
import { heroBlog } from "@/data/banner/commonBanner.dummy";

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterLoading, setNewsletterLoading] = useState(false);

  const [page, setPage] = useState(1);

  const pageSize = 6;

  /**
   * Filter Blogs
   */

  const filteredBlogs = useMemo(() => {
    return blogPageData.blogs.filter((blog) => {
      const matchCategory =
        !selectedCategory ||
        blog.category.slug === selectedCategory;

      const keyword = search.toLowerCase();

      const matchSearch =
        !search ||
        blog.title.toLowerCase().includes(keyword) ||
        blog.excerpt.toLowerCase().includes(keyword);

      return matchCategory && matchSearch;
    });
  }, [search, selectedCategory]);

  /**
   * Pagination
   */

  const totalPages = Math.ceil(filteredBlogs.length / pageSize);

  const paginatedBlogs = filteredBlogs.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  /**
   * Newsletter
   */

  const handleNewsletter = async () => {
    if (!newsletterEmail) return;

    setNewsletterLoading(true);

    // await subscribe API

    setTimeout(() => {
      setNewsletterLoading(false);
      setNewsletterEmail("");
    }, 1000);
  };

  return (
    <main>

      {/* Hero */}

      <Hero
        data={heroBlog}
      />

      {/* Featured Blog */}

      <FeaturedPost
        blog={blogPageData.featuredPost}
      />

      {/* Content */}

      <section className="py-20">

        <div className="grid px-8 lg:px-20 gap-12 px-6 lg:grid-cols-3">

          {/* Blog List */}

          <div className="lg:col-span-2">

            <BlogGrid
              blogs={paginatedBlogs}
            />

            <BlogPagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />

          </div>

          {/* Sidebar */}

          <BlogSidebar
            search={search}
            onSearchChange={setSearch}
            selectedCategory={selectedCategory}
            onCategoryChange={(slug: any) => {
              setSelectedCategory(slug);
              setPage(1);
            }}
            newsletterEmail={newsletterEmail}
            onNewsletterEmailChange={setNewsletterEmail}
            onNewsletterSubmit={handleNewsletter}
            newsletterLoading={newsletterLoading}
            categories={blogPageData.categories}
            recentPosts={blogPageData.recentPosts}
            popularPosts={blogPageData.popularPosts}
            tags={blogPageData.tags}
          />

        </div>

      </section>

    </main>
  );
}