import { HomeServiceSection } from "@/types/service/homeService";

export const serviceData: HomeServiceSection = {
  badge: "Our Services",

  heading: "We Build",

  highlight: "Digital Solutions",

  services: [
    {
      id: 1,
      title: "Web Development",
      description:
        "Modern, responsive and scalable websites built with the latest technologies.",
      image: "/services/web-development.png",
      href: "/services/web-development",
    },
    {
      id: 2,
      title: "Mobile App Development",
      description:
        "Native and cross-platform mobile applications for Android and iOS.",
      image: "/services/mobile-app-development.jpeg",
      href: "/services/mobile-development",
    },
    {
      id: 3,
      title: "UI / UX Design",
      description:
        "Beautiful, user-friendly and engaging digital experiences for your customers.",
      image: "/services/ui.jpeg",
      href: "/services/ui-ux",
    },
    {
      id: 4,
      title: "Cloud Solutions",
      description:
        "Cloud migration, DevOps and infrastructure management using AWS & Azure.",
      image: "/services/cloude-solutions.jpeg",
      href: "/services/cloud",
    },
    {
      id: 5,
      title: "AI Solutions",
      description:
        "AI chatbots, automation, machine learning and intelligent business solutions.",
      image: "/services/AI-Solution.png",
      href: "/services/ai-solutions",
    },
    {
      id: 6,
      title: "Digital Marketing",
      description:
        "SEO, social media marketing and performance campaigns to grow your business.",
      image: "/services/digital-marketing.png",
      href: "/services/digital-marketing",
    },
  ],
};