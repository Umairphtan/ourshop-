"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="min-h-[90vh] bg-black flex items-center justify-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl"
      >
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-yellow-400 leading-tight">
          Build Modern
          <span className="text-emerald-500"> Web Experiences</span>
        </h1>

        {/* Sub Text */}
        <p className="mt-6 text-lg md:text-xl text-gray-300">
          Powerful, scalable and beautiful web applications using
          Next.js, React and modern UI design.
        </p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/collections"
            className="bg-emerald-500 text-black px-8 py-3 rounded-full font-semibold hover:bg-emerald-400 transition"
          >
            Explore Collections
          </Link>

          <Link
            href="/contact"
            className="border-2 border-yellow-400 text-yellow-400 px-8 py-3 rounded-full font-semibold hover:bg-yellow-400 hover:text-black transition"
          >
            Contact Us
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
