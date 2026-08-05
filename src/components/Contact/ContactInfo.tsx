"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock3,
} from "lucide-react";

import { ContactInfoData } from "@/types/contact/contact.type";
import { FaFacebook } from "react-icons/fa6";
import { BsInstagram, BsTwitter } from "react-icons/bs";
import { LiaLinkedin } from "react-icons/lia";

interface ContactInfoProps {
  data: ContactInfoData;
}

export default function ContactInfo({
  data,
}: ContactInfoProps) {
  const getIcon = (icon: string) => {
    switch (icon) {
      case "phone":
        return <Phone size={22} />;

      case "mail":
        return <Mail size={22} />;

      case "map":
        return <MapPin size={22} />;

      case "clock":
        return <Clock3 size={22} />;

      case "facebook":
        return <FaFacebook size={20} />;

      case "linkedin":
        return <LiaLinkedin size={20} />;

      case "instagram":
        return <BsInstagram size={20} />;

      case "twitter":
        return <BsTwitter size={20} />;

      default:
        return null;
    }
  };

  return (
    <section className="rounded-3xl bg-slate-900 p-8 text-white lg:p-10">

      <span className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold">
        {data.badge}
      </span>

      <h2 className="mt-6 text-4xl font-bold leading-tight">
        {data.heading}
      </h2>

      <p className="mt-5 leading-8 text-slate-300">
        {data.description}
      </p>

      {/* Contact Items */}

      <div className="mt-10 space-y-6">

        {data.contact.map((item) => {

          const content = (
            <div className="group flex items-start gap-5 rounded-2xl border border-slate-700 bg-slate-800 p-5 transition hover:border-blue-500 hover:bg-slate-700">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">

                {getIcon(item.icon)}

              </div>

              <div>

                <h4 className="font-semibold">
                  {item.title}
                </h4>

                <p className="mt-1 text-slate-300">
                  {item.value}
                </p>

              </div>

            </div>
          );

          return item.href ? (
            <Link
              key={item.id}
              href={item.href}
            >
              {content}
            </Link>
          ) : (
            <div key={item.id}>
              {content}
            </div>
          );
        })}

      </div>

      {/* Social */}

      <div className="mt-12">

        <h3 className="mb-5 text-xl font-semibold">
          Follow Us
        </h3>

        <div className="flex flex-wrap gap-4">

          {data.socials.map((social) => (

            <Link
              key={social.id}
              href={social.href}
              target="_blank"
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 transition hover:bg-blue-600"
            >
              {getIcon(social.icon)}
            </Link>

          ))}

        </div>

      </div>

      {/* Bottom Card */}

      <div className="mt-12 rounded-2xl border border-blue-500 bg-blue-600/10 p-6">

        <h3 className="text-xl font-bold">
          Need Immediate Assistance?
        </h3>

        <p className="mt-3 leading-7 text-slate-300">
          Our team typically replies within a few hours during business days.
          Feel free to call or email us directly for urgent inquiries.
        </p>

      </div>

    </section>
  );
}