"use client";

import { useEffect, useState } from "react";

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
        fetch("/api/products")
            .then(res => {
                if (!res.ok) throw new Error("API error");
                return res.json();
            })
            .then(data => setProducts(data))
            .catch(err => console.error(err));
    }, []);
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-3xl font-bold mb-8 text-black">Most Selling Products</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map(product => (
                        <div key={product.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
                            <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-md mb-4" />
                            <h3 className="font-semibold text-lg">{product.name}</h3>
                            <p className="text-gray-600">Category: {product.category}</p>
                            <p className="font-bold text-yellow-500">₹{product.price}</p>
                            <p className="text-gray-400 text-sm">Sold: {product.sold}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
