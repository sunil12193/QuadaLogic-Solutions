import { BlogPageData } from "@/types/blog/blog.type";

export const blogPageData: BlogPageData = {
    badge: "Our Blog",

    heading: "Latest",

    highlight: "Insights & Articles",

    description:
        "Stay updated with the latest trends in web development, AI, cloud computing, UI/UX, and digital transformation from the experts at QuadLogic Solutions.",

    hero: {
        badge: "Our Blog",
        heading: "Insights & Resources",
        description:
            "Discover expert articles, tutorials, technology trends, and business insights from QuadLogic Solutions.",
        image: "/blogs/blog-hero.png",
    },

    featuredPost: {
        id: 1,

        slug: "future-of-ai-in-business",

        title: "The Future of AI in Modern Business Applications",

        excerpt:
            "Discover how Artificial Intelligence is transforming industries through automation, analytics, and intelligent customer experiences.",

        content: {
            introduction:
                "Artificial Intelligence is changing the way businesses operate. From automation to predictive analytics, AI is enabling organizations to improve efficiency and deliver better customer experiences.",

            sections: [
                {
                    id: 1,
                    heading: "Why AI Matters",

                    paragraphs: [
                        "Artificial Intelligence helps businesses automate repetitive tasks.",
                        "It provides valuable insights through predictive analytics."
                    ],

                    image: "/blog/ai-section-1.jpg",
                },

                {
                    id: 2,
                    heading: "Benefits",

                    paragraphs: [
                        "AI improves customer support.",
                        "AI reduces operational costs."
                    ],

                    list: [
                        "Automation",
                        "Better Decisions",
                        "Higher Productivity",
                        "Cost Reduction"
                    ],
                },

                {
                    id: 3,
                    heading: "Conclusion",

                    paragraphs: [
                        "Businesses that embrace AI today will stay ahead of the competition."
                    ],

                    quote:
                        "Artificial Intelligence isn't replacing humans; it's empowering them."
                }
            ]
        },
        thumbnail: "/blog/featureImage.jpeg",

        coverImage: "/blog/featureImage.jpeg",

        category: {
            id: 1,
            name: "Artificial Intelligence",
            slug: "artificial-intelligence",
        },

        tags: [
            {
                id: 1,
                name: "AI",
                slug: "ai",
            },
            {
                id: 2,
                name: "Automation",
                slug: "automation",
            },
            {
                id: 3,
                name: "Machine Learning",
                slug: "machine-learning",
            },
        ],

        author: {
            id: 1,
            name: "Sunil Kumar",
            designation: "Founder & Full Stack Developer",
            avatar: "/user/sunil.jpeg",
        },

        publishedDate: "10 July 2026",

        readTime: "8 min read",

        featured: true,

        isPopular: true,

        views: 1354,

        seo: {
            metaTitle: "Future of AI in Business",

            metaDescription:
                "Learn how AI is transforming businesses with automation and intelligent software.",

            keywords: [
                "AI",
                "Artificial Intelligence",
                "Automation",
                "Business",
            ],
        },
    },

    blogs: [
        {
            id: 2,
            slug: "nextjs-best-practices",

            title: "10 Next.js Best Practices Every Developer Should Know",

            excerpt:
                "Build scalable, maintainable, and high-performance Next.js applications using modern best practices.",

            content: {
                introduction:
                    "Next.js has become one of the most popular React frameworks for building fast, scalable, and SEO-friendly web applications. In this article, we'll explore the best practices every developer should follow.",

                sections: [
                    {
                        id: 1,
                        heading: "Introduction",
                        paragraphs: [
                            "Next.js provides built-in features such as Server Components, Static Site Generation, and API Routes.",
                            "Following best practices ensures better maintainability and performance.",
                        ],
                    },

                    {
                        id: 2,
                        heading: "Best Practices",
                        paragraphs: [
                            "Use the App Router for modern applications.",
                            "Optimize images using next/image.",
                        ],

                        list: [
                            "Use TypeScript",
                            "Optimize Images",
                            "Implement SEO",
                            "Lazy Load Components",
                        ],
                    },

                    {
                        id: 3,
                        heading: "Conclusion",
                        paragraphs: [
                            "Applying these practices will help you build production-ready Next.js applications."
                        ],

                        quote:
                            "Write code for the next developer—even if that developer is you.",
                    },
                ],
            },

            thumbnail: "/blogs/blog-2.jpeg",

            coverImage: "/blogs/blog-cover-2.jpg",

            category: {
                id: 2,
                name: "Web Development",
                slug: "web-development",
            },

            tags: [
                {
                    id: 4,
                    name: "Next.js",
                    slug: "nextjs",
                },
                {
                    id: 5,
                    name: "React",
                    slug: "react",
                },
            ],

            author: {
                id: 2,
                name: "Sunil Kumar",
                designation: "Frontend Developer",
                avatar: "/user/sunil.jpeg",
            },

            publishedDate: "05 July 2026",

            readTime: "6 min read",

            featured: false,

            isPopular: true,

            views: 920,

            seo: {
                metaTitle: "",

                metaDescription: "",

                keywords: [],
            },
        },

        {
            id: 3,
            slug: "cloud-computing-guide",

            title: "Why Cloud Computing is Essential for Modern Enterprises",

            excerpt:
                "Cloud platforms enable businesses to scale faster while improving security and operational efficiency.",

            content: {
                introduction:
                    "Cloud computing has revolutionized how businesses deploy and scale applications.",

                sections: [
                    {
                        id: 1,
                        heading: "Benefits of Cloud",

                        paragraphs: [
                            "Cloud platforms reduce infrastructure costs.",
                            "Businesses can scale globally within minutes.",
                        ],

                        list: [
                            "AWS",
                            "Azure",
                            "Google Cloud",
                            "Serverless",
                        ],
                    },

                    {
                        id: 2,
                        heading: "Security",

                        paragraphs: [
                            "Modern cloud providers offer enterprise-grade security and compliance."
                        ],

                        quote:
                            "Cloud isn't the future anymore—it's today's standard.",
                    },
                ],
            },

            thumbnail: "/blogs/blog-3.jpeg",

            coverImage: "/blogs/blog-cover-3.jpeg",

            category: {
                id: 3,
                name: "Cloud",
                slug: "cloud",
            },

            tags: [
                {
                    id: 6,
                    name: "AWS",
                    slug: "aws",
                },
            ],

            author: {
                id: 3,
                name: "Partham Sharma",
                designation: "Cloud Engineer",
                avatar: "/user/partham.jpeg",
            },

            publishedDate: "28 June 2026",

            readTime: "5 min read",

            featured: false,

            isPopular: false,

            views: 510,

            seo: {
                metaTitle: "",

                metaDescription: "",

                keywords: [],
            },
        },

        {
            id: 4,
            slug: "ui-ux-design-trends",

            title: "Top UI/UX Design Trends That Will Dominate 2026",

            excerpt:
                "Explore the latest UI/UX trends that create exceptional digital experiences.",

            content: {
                introduction:
                    "Great design creates memorable user experiences and improves customer satisfaction.",

                sections: [
                    {
                        id: 1,
                        heading: "Modern UI",

                        paragraphs: [
                            "Minimal interfaces improve usability.",
                            "Consistency builds trust.",
                        ],

                        list: [
                            "Glassmorphism",
                            "Dark Mode",
                            "Micro Animations",
                            "Accessibility",
                        ],
                    },

                    {
                        id: 2,
                        heading: "User Experience",

                        paragraphs: [
                            "Design should solve user problems instead of adding unnecessary complexity."
                        ],
                    },
                ],
            },

            thumbnail: "/blogs/blog-4.jpeg",

            coverImage: "/blogs/blog-cover-4.jpeg",

            category: {
                id: 4,
                name: "UI / UX",
                slug: "ui-ux",
            },

            tags: [
                {
                    id: 7,
                    name: "Design",
                    slug: "design",
                },
            ],

            author: {
                id: 4,
                name: "Mohit Kashyap",
                designation: "UI/UX Designer",
                avatar: "/user/mohit.jpeg",
            },

            publishedDate: "20 June 2026",

            readTime: "7 min read",

            featured: false,

            isPopular: true,

            views: 840,

            seo: {
                metaTitle: "",

                metaDescription: "",

                keywords: [],
            },
        },

        {
            id: 5,
            slug: "digital-marketing-strategy",

            title: "Digital Marketing Strategies That Actually Work",

            excerpt:
                "Learn proven strategies to generate more leads and improve your online presence.",

            content: {
                introduction:
                    "Digital marketing is essential for every business looking to grow online.",

                sections: [
                    {
                        id: 1,
                        heading: "SEO",

                        paragraphs: [
                            "Search Engine Optimization increases organic visibility.",
                            "Content marketing builds authority.",
                        ],

                        list: [
                            "SEO",
                            "Content Marketing",
                            "Google Ads",
                            "Social Media",
                        ],
                    },

                    {
                        id: 2,
                        heading: "Lead Generation",

                        paragraphs: [
                            "Combine paid campaigns with quality content to generate qualified leads."
                        ],
                    },
                ],
            },

            thumbnail: "/blogs/blog-5.jpeg",

            coverImage: "/blogs/blog-cover-5.jpeg",

            category: {
                id: 5,
                name: "Digital Marketing",
                slug: "digital-marketing",
            },

            tags: [
                {
                    id: 8,
                    name: "SEO",
                    slug: "seo",
                },
            ],

            author: {
                id: 5,
                name: "Vipin kumar",
                designation: "Digital Marketing Specialist",
                avatar: "/user/vipin.jpeg",
            },

            publishedDate: "12 June 2026",

            readTime: "9 min read",

            featured: false,

            isPopular: false,

            views: 463,

            seo: {
                metaTitle: "",

                metaDescription: "",

                keywords: [],
            },
        },
    ],

    categories: [
        {
            id: 1,
            name: "Artificial Intelligence",
            slug: "artificial-intelligence",
        },
        {
            id: 2,
            name: "Web Development",
            slug: "web-development",
        },
        {
            id: 3,
            name: "Cloud",
            slug: "cloud",
        },
        {
            id: 4,
            name: "UI / UX",
            slug: "ui-ux",
        },
        {
            id: 5,
            name: "Digital Marketing",
            slug: "digital-marketing",
        },
    ],

    recentPosts: [],

    popularPosts: [],

    tags: [
        {
            id: 1,
            name: "AI",
            slug: "ai",
        },
        {
            id: 2,
            name: "Next.js",
            slug: "nextjs",
        },
        {
            id: 3,
            name: "React",
            slug: "react",
        },
        {
            id: 4,
            name: "Cloud",
            slug: "cloud",
        },
        {
            id: 5,
            name: "SEO",
            slug: "seo",
        },
        {
            id: 6,
            name: "UI/UX",
            slug: "ui-ux",
        },
    ],
};

// Populate these automatically from the blogs array
blogPageData.recentPosts = [...blogPageData.blogs].slice(0, 4);

blogPageData.popularPosts = blogPageData.blogs.filter(
    (blog) => blog.isPopular
);