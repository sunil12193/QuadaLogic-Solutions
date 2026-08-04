"use client";

import Image from "next/image";
import Link from "next/link";

import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

import { footerData } from "@/data/footer/footer.dummy";

const socialIcons = {
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  twitter: FaXTwitter,
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 px-10 lg:px-20 text-slate-300">

      <div className="py-10 md:py-20">

        <div className="grid gap-12 lg:grid-cols-12">

          {/* Company Info */}

          <div className="lg:col-span-4">

            <Link href="/" className="inline-flex items-center gap-4">

              <Image
                src={footerData.logo}
                alt={footerData.companyName}
                width={60}
                height={60}
              />

              <div>

                <h2 className="text-2xl font-bold text-white">
                  Quad
                  <span className="text-blue-600">Logic</span>
                </h2>

                <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">
                  Solutions
                </p>

              </div>

            </Link>

            <p className="mt-6 leading-8 text-slate-400">
              {footerData.description}
            </p>

            {/* Social Icons */}

            <div className="mt-8 flex gap-4">

              {footerData.socials.map((social) => {

                const Icon =
                  socialIcons[
                    social.platform as keyof typeof socialIcons
                  ];

                return (
                  <Link
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 transition hover:border-cyan-400 hover:bg-cyan-400 hover:text-slate-950"
                  >
                    <Icon size={18} />
                  </Link>
                );
              })}

            </div>

          </div>

          {/* Dynamic Sections */}

          {footerData.sections.map((section) => (

            <div
              key={section.title}
              className="lg:col-span-2"
            >

              <h3 className="mb-6 text-lg font-semibold text-white">
                {section.title}
              </h3>

              <ul className="space-y-4">

                {section.links.map((link) => (

                  <li key={link.id}>

                    <Link
                      href={link.href}
                      className="transition hover:text-cyan-400"
                    >
                      {link.title}
                    </Link>

                  </li>

                ))}

              </ul>

            </div>

          ))}

          {/* Contact */}

          <div className="lg:col-span-2">

            <h3 className="mb-6 text-lg font-semibold text-white">
              Contact
            </h3>

            <ul className="space-y-5">

              <li className="flex items-start gap-3">

                <Phone
                  size={18}
                  className="mt-1 text-cyan-400"
                />

                <Link
                  href={`tel:${footerData.phone}`}
                  className="hover:text-cyan-400"
                >
                  {footerData.phone}
                </Link>

              </li>

              <li className="flex items-start gap-3">

                <Mail
                  size={18}
                  className="mt-1 text-cyan-400"
                />

                <Link
                  href={`mailto:${footerData.email}`}
                  className="break-all hover:text-cyan-400"
                >
                  {footerData.email}
                </Link>

              </li>

              <li className="flex items-start gap-3">

                <MapPin
                  size={18}
                  className="mt-1 text-cyan-400"
                />

                <span>{footerData.address}</span>

              </li>

            </ul>

          </div>

        </div>

      </div>

      {/* Bottom Bar */}

      <div className="border-t border-slate-800">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-slate-500 md:flex-row">

          <p>{footerData.copyright}</p>

          <div className="flex gap-6">

            <Link
              href="/privacy-policy"
              className="hover:text-cyan-400"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-conditions"
              className="hover:text-cyan-400"
            >
              Terms
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}