import Link from "next/link";
import {
  MapPin,
  Clock3,
  Phone,
  Mail
} from "lucide-react";

import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa6";

export default function TopBar() {
  return (
    <div className="hidden lg:block px-10 border-b border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto flex py-1 items-center justify-between px-6">

        {/* Left Side */}
        <div className="flex items-center gap-6 text-sm">

          <div className="flex items-center gap-2">
            <MapPin size={15} className="text-blue-400" />
            <span>Greater Noida, Uttar Pradesh</span>
          </div>

          <div className="flex items-center gap-2">
            <Clock3 size={15} className="text-blue-400" />
            <span>Mon - Sat : 9:30 AM - 6:30 PM</span>
          </div>

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6 text-sm">

          <Link
            href="tel:+917503397153"
            className="flex items-center gap-2 transition hover:text-blue-400"
          >
            <Phone size={15} />
            +91 75033 97153
          </Link>

          <Link
            href="mailto:hello@quadlogicsolutions.com"
            className="flex items-center gap-2 transition hover:text-blue-400"
          >
            <Mail size={15} />
            hello@quadlogicsolutions.com
          </Link>

          <div className="flex items-center gap-3 border-l border-slate-700 pl-4">

            <Link
              href="#"
              className="transition hover:text-blue-400"
            >
              <FaLinkedinIn size={17} />
            </Link>

            <Link
              href="#"
              className="transition hover:text-blue-400"
            >
              <FaFacebookF size={17} />
            </Link>

            <Link
              href="#"
              className="transition hover:text-pink-400"
            >
              <FaInstagram size={17} />
            </Link>

          </div>

        </div>
      </div>
    </div>
  );
}