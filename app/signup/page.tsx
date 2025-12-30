"use client";

import { useState } from "react";
import { useAuth } from "../context/authcontext";
import Link from "next/link";

export default function SignupPage() {
    const { login } = useAuth();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignup = () => {
        if (!username || !email || !password) {
            alert("All fields are required");
            return;
        }

        login({ username, email });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-yellow-50 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                {/* Header */}
                <div className="text-center mb-6">
                    <h2 className="text-3xl font-bold text-gray-900">
                        Create Account
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Join our light shop today 🌿
                    </p>
                </div>

                {/* Username */}
                <div className="mb-4">
                    <label className="text-sm font-medium text-gray-700">
                        Username
                    </label>
                    <input
                        className="mt-1 w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                        placeholder="Enter username"
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>

                {/* Email */}
                <div className="mb-4">
                    <label className="text-sm font-medium text-gray-700">
                        Email
                    </label>
                    <input
                        type="email"
                        className="mt-1 w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                        placeholder="Enter email"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                {/* Password */}
                <div className="mb-6">
                    <label className="text-sm font-medium text-gray-700">
                        Password
                    </label>
                    <input
                        type="password"
                        className="mt-1 w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                        placeholder="••••••••"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>


                <button
                    onClick={handleSignup}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-md"
                >
                    Sign Up
                </button>


                <p className="text-center text-sm text-gray-600 mt-5">
                    Already have an account?{" "}
                    <Link
                        href="/login"
                        className="text-yellow-600 font-semibold hover:underline"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}
