import { notFound } from "next/navigation";
import BlogHero from "@/components/Banner/Hero";

import { blogPageData } from "@/data/blog/blog.dummy";
import BlogContent from "@/components/Blogs/detail/BlogContent";
import RelatedBlogs from "@/components/Blogs/detail/RelatedBlog";

interface BlogDetailsPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function BlogDetailsPage({
    params,
}: BlogDetailsPageProps) {
    const { slug } = await params;

    const blog = blogPageData.blogs.find(
        (item) => item.slug === slug
    );

    if (!blog) {
        notFound();
    }

    const relatedBlogs = blogPageData.blogs
        .filter(
            (item) =>
                item.id !== blog.id &&
                item.category.slug === blog.category.slug
        )
        .slice(0, 3);

    return (
        <main className="">

            {/* Banner */}

            <BlogHero
                data={{
                    badge: blog.category.name,
                    heading: blog.title,
                    description: blog.excerpt,
                    image: blog.thumbnail,
                }}
            />

            {/* Content */}

            <BlogContent blog={blog} />

            {/* Related */}

            <RelatedBlogs
                currentBlogId={blog.id}
                blogs={blogPageData.blogs}
            />

        </main>
    );
}