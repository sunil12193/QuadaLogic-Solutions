import { IndustriesSection } from "@/types/industries.type";

export const industriesData: IndustriesSection = {
  badge: "Industries",

  heading: "Industries",

  highlight: "We Empower",

  description:
    "We help businesses across multiple industries build scalable digital products, automate workflows, and accelerate growth through innovative technology solutions.",

  buttonText: "View Our Services",

  buttonLink: "/services",

  industries: [
    {
      id: 1,
      title: "Healthcare",
      description:
        "Hospital management systems, telemedicine platforms, healthcare apps, and patient management solutions.",
      image: "/industries/industry-1.png",
    },
    {
      id: 2,
      title: "Education",
      description:
        "Learning management systems, e-learning portals, student management software, and virtual classrooms.",
      image: "/industries/industry-2.png",
    },
    {
      id: 3,
      title: "Finance & FinTech",
      description:
        "Secure banking applications, payment gateways, accounting software, and financial dashboards.",
      image: "/industries/industry-3.png",
    },
    {
      id: 4,
      title: "Real Estate",
      description:
        "Property management systems, CRM platforms, listing portals, and virtual property solutions.",
      image: "/industries/industry-4.png",
    },
    {
      id: 5,
      title: "Retail & E-Commerce",
      description:
        "Online stores, inventory systems, POS solutions, and customer engagement platforms.",
      image: "/industries/industry-5.png",
    },
    {
      id: 6,
      title: "Manufacturing",
      description:
        "ERP systems, production monitoring, warehouse management, and supply chain automation.",
      image: "/industries/industry-6.png",
    },
  ],
};