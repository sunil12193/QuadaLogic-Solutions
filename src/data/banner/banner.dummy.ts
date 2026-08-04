import { BannerContent } from "@/types/banner/banner";

export const BannerData: BannerContent = {
  badge: "🚀 Trusted Software Development Company",

  title: "Transform Your",

  highlight: "Business Digitally",

  description:
    "QuadLogic Solutions builds modern websites, mobile applications, AI-powered software, cloud solutions, and digital experiences that help businesses grow.",

  image: "/banner.png",

  buttons: [
    {
      id: 1,
      label: "Get Free Consultation",
      href: "/contact",
      variant: "primary",
    },
    {
      id: 2,
      label: "Explore Services",
      href: "/services",
      variant: "secondary",
    },
  ],

  features: [
    {
      id: 1,
      title: "100% Custom Solutions",
    },
    {
      id: 2,
      title: "Modern Technologies",
    },
    {
      id: 3,
      title: "Dedicated Support",
    },
  ],
};