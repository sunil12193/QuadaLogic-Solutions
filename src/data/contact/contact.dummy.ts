import { ContactInfoData, WhyContactData } from "@/types/contact/contact.type";

export const contactInfoData: ContactInfoData = {
  badge: "Contact Information",

  heading: "Let's Start a Conversation",

  description:
    "Whether you're looking for a new website, mobile application, AI solution, or digital transformation, our team is here to help.",

  contact: [
    {
      id: 1,
      title: "Phone",
      value: "+91 98765 43210",
      href: "tel:+919876543210",
      icon: "phone",
    },
    {
      id: 2,
      title: "Email",
      value: "contact@quadlogicsolutions.com",
      href: "mailto:contact@quadlogicsolutions.com",
      icon: "mail",
    },
    {
      id: 3,
      title: "Office",
      value: "Ghaziabad, Uttar Pradesh, India",
      icon: "map",
    },
    {
      id: 4,
      title: "Working Hours",
      value: "Mon - Sat | 10:00 AM - 7:00 PM",
      icon: "clock",
    },
  ],

  socials: [
    {
      id: 1,
      name: "Facebook",
      href: "#",
      icon: "facebook",
    },
    {
      id: 2,
      name: "LinkedIn",
      href: "#",
      icon: "linkedin",
    },
    {
      id: 3,
      name: "Instagram",
      href: "#",
      icon: "instagram",
    },
    {
      id: 4,
      name: "X",
      href: "#",
      icon: "twitter",
    },
  ],
};


export const whyContactData: WhyContactData = {
  badge: "Why Choose QuadLogic",

  heading: "More Than Development,",

  highlight: "We Build Partnerships",

  description:
    "We combine strategy, design, and engineering to deliver scalable digital solutions that help businesses grow faster and smarter.",

  items: [
    {
      id: 1,
      title: "Fast Response",
      description:
        "Receive a response from our experts within 24 business hours with the right technical guidance.",
      icon: "zap",
      stat: "<24 Hrs",
    },
    {
      id: 2,
      title: "Expert Developers",
      description:
        "Experienced developers specializing in Web, Mobile, Cloud, AI and Enterprise Software.",
      icon: "users",
      stat: "25+",
    },
    {
      id: 3,
      title: "100% Secure",
      description:
        "Your project and business information remain confidential with optional NDA support.",
      icon: "shield",
      stat: "100%",
    },
    {
      id: 4,
      title: "End-to-End Support",
      description:
        "From planning and UI/UX to deployment and maintenance—we stay with you throughout.",
      icon: "headphones",
      stat: "24/7",
    },
  ],
};