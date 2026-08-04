"use client";
import { navbarData } from "@/data/header/navbar.dummy";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, Search } from "lucide-react";
import { useState } from "react";

const services = [
    "Web Development",
    "Mobile Development",
    "UI / UX Design",
    "Cloud Solutions",
    "AI Solutions",
    "Digital Marketing",
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 px-10 lg:px-20 z-50 bg-white shadow-sm">

            <div className="flex h-20  items-center justify-between">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-3">
                    <Image
                        src="/logo.svg"
                        alt="QuadLogic Solutions"
                        width={60}
                        height={60}
                        priority
                    />

                    <div className="flex flex-col leading-none">
                        <h1 className="text-2xl font-extrabold tracking-tight">
                            <span className="text-[#0B1F75]">Quad</span>
                            <span className="text-[#2563EB]">Logic</span>
                        </h1>

                        <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#25B7E8]">
                            Solutions
                        </span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden items-center gap-8 lg:flex">

                    <nav className="hidden items-center gap-8 lg:flex">

                        {navbarData.map((item) => {

                            if (item.hasMegaMenu) {
                                return (
                                    <div
                                        key={item.id}
                                        className="group relative"
                                    >

                                        <button className="flex items-center gap-1 font-medium hover:text-blue-600">
                                            {item.title}
                                            <ChevronDown size={18} />
                                        </button>

                                        <div className="invisible absolute left-0 top-5 w-75 rounded-xl bg-white p-6 opacity-0 shadow-xl transition-all duration-300 group-hover:visible group-hover:opacity-100">

                                            <div className="grid gap-3">

                                                {item.children?.map((service) => (
                                                    <Link
                                                        key={service.id}
                                                        href={service.href}
                                                        className="rounded-lg px-3 py-2 hover:bg-blue-50 hover:text-blue-600"
                                                    >
                                                        {service.title}
                                                    </Link>
                                                ))}

                                            </div>

                                        </div>

                                    </div>
                                );
                            }

                            return (
                                <Link
                                    key={item.id}
                                    href={item.href!}
                                    className="font-medium hover:text-blue-600"
                                >
                                    {item.title}
                                </Link>
                            );

                        })}

                    </nav>

                </nav>

                {/* Right Side */}
                <div className="hidden items-center gap-4 lg:flex">

                    <button className="rounded-full p-2 transition hover:bg-slate-100">
                        <Search size={20} />
                    </button>

                    <Link
                        href="/contact"
                        className="rounded-full bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
                    >
                        Get a Quote
                    </Link>

                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setOpen(!open)}
                    className="lg:hidden"
                >
                    <Menu size={28} />
                </button>

            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="flex flex-col">

                    {navbarData.map((item) => (

                        <div key={item.id}>

                            {!item.hasMegaMenu ? (

                                <Link
                                    href={item.href!}
                                    className="block py-3"
                                >
                                    {item.title}
                                </Link>

                            ) : (

                                <>
                                    <div className="py-3 font-semibold">
                                        {item.title}
                                    </div>

                                    <div className="ml-4">

                                        {item.children?.map((child) => (

                                            <Link
                                                key={child.id}
                                                href={child.href}
                                                className="block py-2 text-sm text-gray-600"
                                            >
                                                {child.title}
                                            </Link>

                                        ))}

                                    </div>

                                </>

                            )}

                        </div>

                    ))}

                </div>
            )}

        </header>
    );
}