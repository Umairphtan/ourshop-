"use client";

import { useState } from "react";

export default function ContactPage() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!form.name || !form.email || !form.subject || !form.message) {
            alert("All fields are required!");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(form.email)) {
            alert("Please enter a valid email");
            return;
        }

        // Demo: Here you can send form to backend API
        console.log("Form submitted:", form);
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });

        setTimeout(() => setStatus("idle"), 5000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 p-6">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-extrabold text-gray-900">Contact Us</h2>
                    <p className="text-gray-600 mt-2">We would love to hear from you! 🌿</p>
                </div>

                {/* Grid: Form + Address */}
                <div className="grid md:grid-cols-2 gap-12">

                    {/* Form */}
                    <div className="bg-white rounded-2xl shadow-xl p-8">
                        {status === "success" && (
                            <div className="mb-4 p-4 bg-green-100 text-green-800 rounded-lg text-center">
                                ✅ Your message has been sent successfully!
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">

                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Your Name"
                                className="w-full p-4 border rounded-lg placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                            />

                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="Your Email"
                                className="w-full p-4 border rounded-lg placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                            />

                            <input
                                type="text"
                                name="subject"
                                value={form.subject}
                                onChange={handleChange}
                                placeholder="Subject"
                                className="w-full p-4 border rounded-lg placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                            />

                            <textarea
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                placeholder="Your Message"
                                rows={6}
                                className="w-full p-4 border rounded-lg placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                            />

                            <button
                                type="submit"
                                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg shadow-md transition duration-200 transform hover:scale-105"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Address + Map */}
                    <div className="flex flex-col justify-center space-y-6">

                        {/* Address Info */}
                        <div className="bg-white rounded-2xl shadow-xl p-6">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Our Store</h3>
                            <p className="text-gray-600">Reco Shop 🌿</p>
                            <p className="text-gray-600">shop no 15 madina market shah alam </p>
                            <p className="text-gray-600">Email: Uk2039487@gmail.com</p>
                            <p className="text-gray-600">Phone: +92 326 - 0611728</p>
                        </div>

                        {/* Map */}
                        <div className="w-full h-64 rounded-lg overflow-hidden shadow-lg">
                            <iframe
                                title="Light Shop Location"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086504903207!2d-122.41941508468187!3d37.774929279759565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064b1b0f5c7%3A0x2a5f8a2db9f8f4a!2sSan+Francisco!5e0!3m2!1sen!2sus!4v1695930849615!5m2!1sen!2sus"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                className="rounded-lg"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
