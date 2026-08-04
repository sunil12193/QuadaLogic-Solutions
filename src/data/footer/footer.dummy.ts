import { FooterData } from "@/types/footer/footer.type";

export const footerData: FooterData = {
  companyName: "QuadLogic Solutions",

  logo: "/logo.svg",

  description:
    "QuadLogic Solutions is a modern software development company providing web, mobile, cloud, AI, and digital transformation services to businesses worldwide.",

  phone: "+91 98765 43210",

  email: "info@quadlogicsolutions.com",

  address:
    "Ghaziabad, Uttar Pradesh, India",

  socials: [
    {
      platform: "facebook",
      href: "#",
    },
    {
      platform: "linkedin",
      href: "#",
    },
    {
      platform: "instagram",
      href: "#",
    },
    {
      platform: "twitter",
      href: "#",
    },
  ],

  sections: [
    {
      title: "Company",
      links: [
        {
          id: 1,
          title: "About Us",
          href: "/about",
        },
        {
          id: 2,
          title: "Our Team",
          href: "/team",
        },
        {
          id: 3,
          title: "Careers",
          href: "/careers",
        },
        {
          id: 4,
          title: "Contact",
          href: "/contact",
        },
      ],
    },

    {
      title: "Services",
      links: [
        {
          id: 1,
          title: "Web Development",
          href: "/services/web-development",
        },
        {
          id: 2,
          title: "Mobile Development",
          href: "/services/mobile-development",
        },
        {
          id: 3,
          title: "AI Solutions",
          href: "/services/ai-solutions",
        },
        {
          id: 4,
          title: "Cloud Solutions",
          href: "/services/cloud",
        },
      ],
    },

    {
      title: "Resources",
      links: [
        {
          id: 1,
          title: "Blog",
          href: "/blog",
        },
        {
          id: 2,
          title: "Portfolio",
          href: "/portfolio",
        },
        {
          id: 3,
          title: "FAQs",
          href: "/faq",
        },
        {
          id: 4,
          title: "Privacy Policy",
          href: "/privacy-policy",
        },
      ],
    },
  ],

  copyright:
    "© 2026 QuadLogic Solutions. All Rights Reserved.",
};