import { NavItem } from "@/types/header/navbar";

export const navbarData: NavItem[] = [
  {
    id: 1,
    title: "Home",
    href: "/",
  },
  {
    id: 2,
    title: "About",
    href: "/about",
  },
  {
    id: 3,
    title: "Services",
    hasMegaMenu: true,
    children: [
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
        title: "UI / UX Design",
        href: "/services/ui-ux",
      },
      {
        id: 4,
        title: "Cloud Solutions",
        href: "/services/cloud",
      },
      {
        id: 5,
        title: "AI Solutions",
        href: "/services/ai-solutions",
      },
      {
        id: 6,
        title: "Digital Marketing",
        href: "/services/digital-marketing",
      },
    ],
  },
  {
    id: 4,
    title: "Portfolio",
    href: "/portfolio",
  },
  {
    id: 5,
    title: "Blog",
    href: "/blog",
  },
  {
    id: 6,
    title: "Careers",
    href: "/careers",
  },
  {
    id: 7,
    title: "Contact",
    href: "/contact",
  },
];