"use client";

import { useState, useEffect } from "react";
import { products as allProducts } from "@/data/api";
import { div } from "framer-motion/client";

interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    image: string;
    sold: number;
}

export default function MostSelling() {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const mostSelling = allProducts.sort((a, b) => b.sold - a.sold);
        setProducts(mostSelling);
    }, []);

    return (
        <div>
            <div><h1 className="flex justify-center text-4xl font-bold m-10"> <span className="text-amber-300"> OUR MOST  SEL  </span> LING PRODUCTS </h1></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                {products.map((p) => (
                    <div
                        key={p.id}
                        className="border rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 bg-white"
                    >
                        <div className="h-48 w-full relative">
                            <img
                                src={p.image}
                                alt={p.name}
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-lg mb-1">{p.name}</h3>
                            <p className="text-gray-600 mb-2">Category: {p.category}</p>
                            <p className="text-yellow-500 font-bold text-lg mb-1">₹{p.price}</p>
                            <p className="text-gray-400 text-sm">Sold: {p.sold}</p>
                        </div>
                    </div>
                ))}
            </div></div >
    );
}
