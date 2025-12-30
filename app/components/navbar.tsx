"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "Collections", path: "/collections" },
    { name: "Contact", path: "/contact" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="bg-black text-yellow-400 px-6 py-4 shadow-lg sticky top-0 z-50">
            <div className="relative max-w-7xl mx-auto flex items-center">

                {/* Logo - Left */}
                <Link
                    href="/"
                    className="text-2xl font-bold tracking-wide z-10"
                >
                    <span className="text-yellow-400">Next</span>
                    <span className="text-emerald-500">Store</span>
                </Link>

                {/* Center Links */}
                <ul className="hidden md:flex gap-10 items-center absolute left-1/2 -translate-x-1/2">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link
                                href={link.path}
                                className="relative group font-medium text-yellow-300 hover:text-emerald-500 transition"
                            >
                                {link.name}
                                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-emerald-500 transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Login Button - Right */}
                <div className="ml-auto hidden md:block">
                    <Link
                        href="/login"
                        className="bg-emerald-500 text-black px-6 py-2 rounded-full font-semibold hover:bg-emerald-400 transition"
                    >
                        Login
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setOpen(!open)}
                    className="ml-auto md:hidden text-emerald-500"
                >
                    {open ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {open && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="md:hidden mt-4 bg-black border-t border-emerald-500"
                >
                    <ul className="flex flex-col gap-4 p-4 text-center">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.path}
                                onClick={() => setOpen(false)}
                                className="text-yellow-300 hover:text-emerald-500 transition"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <Link
                            href="/login"
                            className="bg-emerald-500 text-black py-2 rounded-full font-semibold"
                        >
                            Login
                        </Link>
                    </ul>
                </motion.div>
            )}
        </nav>
    );
}
