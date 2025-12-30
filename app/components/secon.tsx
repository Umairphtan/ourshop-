"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function SecondaryHero() {
  return (
    <section className="bg-white py-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-6xl mx-auto px-6 text-center"
      >
        {/* Badge */}
        <span className="inline-block mb-4 px-4 py-1 text-sm font-semibold rounded-full bg-yellow-100 text-yellow-600">
          ⚡ Power Your Home
        </span>

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-extrabold text-black leading-tight">
          Smart Lighting & Efficient
          <span className="text-emerald-500"> Electrical Solutions</span>
        </h2>

        {/* Text */}
        <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
          Upgrade your home with energy-efficient LED lights, stylish fans and
          durable electrical accessories at the best prices.
        </p>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-10"
        >
          <Link
            href="/collections"
            className="inline-block bg-emerald-500 text-black px-10 py-3 rounded-full font-semibold hover:bg-emerald-400 transition"
          >
            Shop Electrical Products
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
