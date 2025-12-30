// import Link from "next/link";

// export default function FeaturedCategories() {
//     const categories = [
//         { title: "Ceiling Fans", image: "/celing.jpg", link: "/collections/ceiling-fans" },
//         { title: "Pedestal Fans", image: "/pedi.jpg", link: "/collections/pedestal-fans" },
//         { title: "Exhaust Fans", image: "/exaust.jpg", link: "/collections/exhaust-fans" },
//         { title: "LED Bulbs", image: "/ledbulb.jpg", link: "/collections/led-bulbs" },
//         { title: "Tube Lights", image: "/tub.jpg", link: "/collections/tube-lights" },
//         { title: "Panel Lights", image: "/panel.jpg", link: "/collections/panel-lights" },
//         { title: "Fancy Lights", image: "/fancy.jpg", link: "/collections/fancy-lights" },
//         { title: "Wall Lights", image: "/wall.avif", link: "/collections/wall-lights" },
//         { title: "Electrical Accessories", image: "/SWITHC.jpg", link: "/collections/accessories" },
//     ];

//     return (
//         <section className="py-20 bg-white">
//             <div className="max-w-7xl mx-auto px-6">

//                 {/* Heading */}
//                 <div className="text-center mb-14">
//                     <h2 className="text-3xl md:text-4xl font-bold text-black">
//                         Shop by <span className="text-yellow-500">Category</span>
//                     </h2>
//                     <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
//                         Premium fans, lights and electrical solutions for homes & offices.
//                     </p>
//                 </div>

//                 {/* Grid */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//                     {categories.map((cat, index) => (
//                         <Link
//                             key={index}
//                             href={cat.link}
//                             className="group relative overflow-hidden rounded-3xl border border-gray-200 shadow-md hover:shadow-xl transition"
//                         >
//                             {/* Image */}
//                             <img
//                                 src={cat.image}
//                                 alt={cat.title}
//                                 className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
//                             />

//                             {/* Overlay */}
//                             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition"></div>

//                             {/* Content */}
//                             <div className="absolute bottom-6 left-6 right-6">
//                                 <h3 className="text-2xl font-bold text-white group-hover:text-yellow-400 transition">
//                                     {cat.title}
//                                 </h3>
//                                 <span className="inline-block mt-2 text-sm text-emerald-400 underline">
//                                     Shop Now
//                                 </span>
//                             </div>
//                         </Link>
//                     ))}
//                 </div>

//             </div>
//         </section>
//     );
// }
