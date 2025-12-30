import { ShieldCheck, Leaf, Truck, Star } from "lucide-react";

export default function WhyChooseUs() {
    const points = [
        {
            icon: <ShieldCheck className="w-8 h-8 text-emerald-500" />,
            title: "Quality Assured Products",
            desc: "All fans, lights and electrical items are quality-checked and certified.",
        },
        {
            icon: <Leaf className="w-8 h-8 text-yellow-500" />,
            title: "Energy Efficient",
            desc: "Our LED lights and fans are energy-saving and eco-friendly.",
        },
        {
            icon: <Truck className="w-8 h-8 text-emerald-500" />,
            title: "Fast & Safe Delivery",
            desc: "Quick delivery with secure packaging across the country.",
        },
        {
            icon: <Star className="w-8 h-8 text-yellow-500" />,
            title: "Trusted by Customers",
            desc: "Thousands of happy customers trust us for lighting & electrical needs.",
        },
    ];

    return (
        <section className="bg-white py-20">
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}
                <div className="text-center mb-14">
                    <h2 className="text-3xl md:text-4xl font-bold text-black">
                        Why Choose <span className="text-yellow-500">Us</span>
                    </h2>
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        Your one-stop shop for premium lights, fans and electrical accessories.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {points.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-8 border border-gray-200 shadow-md hover:shadow-xl transition group"
                        >
                            {/* Icon */}
                            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-black/5 mb-5 group-hover:bg-black transition">
                                {item.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-lg font-semibold text-black mb-2 group-hover:text-emerald-600 transition">
                                {item.title}
                            </h3>

                            {/* Desc */}
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
