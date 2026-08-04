import { DemandSection } from "@/types/demand.type";

export const demandData: DemandSection = {
  badge: "Most Requested Services",

  heading: "What Our",

  highlight: "Clients Need Most",

  description:
    "Businesses choose QuadLogic Solutions for innovative technology that improves efficiency, customer engagement, and long-term growth.",

  cards: [
    {
      id: 1,
      title: "Business Website Development",
      description:
        "Professional, responsive, and SEO-friendly websites that establish a strong online presence and generate quality leads.",
      image: "/services/web-development.png",
      href: "/services/web-development",
    },
    {
      id: 2,
      title: "Custom Business Software",
      description:
        "Tailor-made ERP, CRM, HRMS, and management systems designed to streamline operations and boost productivity.",
      image: "/services/software.webp",
      href: "/services/custom-software",
    },
    {
      id: 3,
      title: "AI Automation Solutions",
      description:
        "AI chatbots, workflow automation, and intelligent solutions that save time and enhance customer experiences.",
      image: "/services/AI-Solution.png",
      href: "/services/ai-solutions",
    },
  ],
};