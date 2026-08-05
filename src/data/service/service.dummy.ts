import { HomeServiceSection } from "@/types/service/homeService";
import { ServicesPageData } from "@/types/service/service.type";

export const homeServiceData: HomeServiceSection = {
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

export const servicesData: ServicesPageData = {
  badge: "Our Services",

  heading: "Solutions That",

  highlight: "Drive Business Growth",

  description:
    "From startups to enterprises, we deliver scalable digital solutions designed to accelerate innovation and business success.",

  services: [
    {
      id: 1,
      title: "Website Development",
      slug: "website-development",
      description:
        "Modern responsive websites built using Next.js, React and the latest technologies.",
      image: "/services/web-development.jpeg",
    },
    {
      id: 2,
      title: "Mobile App Development",
      slug: "mobile-development",
      description:
        "Cross-platform Android & iOS applications with excellent performance.",
      image: "/services/mobile-development.jpeg",
    },
    {
      id: 3,
      title: "Custom Software",
      slug: "software-development",
      description:
        "Business software tailored to automate operations and improve productivity.",
      image: "/services/software-development.jpeg",
    },
    {
      id: 4,
      title: "UI / UX Design",
      slug: "ui-ux-design",
      description:
        "Beautiful and user-focused interfaces that improve customer engagement.",
      image: "/services/ui-ux-design.jpeg",
    },
    {
      id: 5,
      title: "Cloud Solutions",
      slug: "cloud-solutions",
      description:
        "Secure cloud infrastructure, deployment and DevOps automation.",
      image: "/services/cloude.jpeg",
    },
    {
      id: 6,
      title: "AI Solutions",
      slug: "ai-solutions",
      description:
        "AI-powered applications, chatbots and automation solutions for businesses.",
      image: "/services/ai.jpeg",
    },
  ],
};