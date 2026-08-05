export interface BlogAuthor {
    id: number;
    name: string;
    designation: string;
    avatar: string;
}
export interface BlogHero {
    badge: string;
    heading: string;
    description: string;
    image: string;
}

export interface BlogContent {
  introduction: string;
  sections: BlogSection[];
}

export interface BlogSection {
  id: number;
  heading: string;
  paragraphs: string[];

  image?: string;
  quote?: string;
  list?: string[];
  code?: string;
}

export interface BlogCategory {
    id: number;
    name: string;
    slug: string;
}

export interface BlogTag {
    id: number;
    name: string;
    slug: string;
}

export interface BlogSEO {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
}

export interface Blog {
    id: number;
    slug: string;

    title: string;
    excerpt: string;
    content: BlogContent;

    thumbnail: string;
    coverImage: string;

    category: BlogCategory;
    tags: BlogTag[];

    author: BlogAuthor;

    publishedDate: string;
    readTime: string;

    featured: boolean;
    isPopular: boolean;

    views: number;

    seo: BlogSEO;
}

export interface BlogPageData {
    badge: string;
    heading: string;
    highlight: string;
    description: string;

    hero: BlogHero;

    featuredPost: Blog;

    blogs: Blog[];

    categories: BlogCategory[];

    recentPosts: Blog[];

    popularPosts: Blog[];

    tags: BlogTag[];
}

export interface BlogSidebarProps {
    // Search
    search: string;
    onSearchChange: (value: string) => void;

    // Category
    selectedCategory: string;
    onCategoryChange: (slug: string) => void;

    // Newsletter
    newsletterEmail: string;
    onNewsletterEmailChange: (value: string) => void;
    onNewsletterSubmit: () => void;
    newsletterLoading?: boolean;

    // Data
    categories: BlogCategory[];
    recentPosts: Blog[];
    popularPosts?: Blog[];
    tags?: BlogTag[];
}