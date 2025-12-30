"use client";

import { useState } from "react";
import { useAuth } from "../context/authcontext";
import Link from "next/link";

export default function LoginPage() {
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        if (!email || !password) {
            alert("Email and password required");
            return;
        }

        const storedUser = localStorage.getItem("user");

        if (!storedUser) {
            alert("Account not found. Please signup first.");
            return;
        }

        const user = JSON.parse(storedUser);

        if (user.email !== email) {
            alert("Invalid email");
            return;
        }

        login({ email: user.email, username: user.username });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-yellow-50 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                
                <div className="text-center mb-6">
                    <h2 className="text-3xl font-bold text-gray-900">
                        Login
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Welcome back to our light shop 🌿
                    </p>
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
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

    
                <div className="mb-6">
                    <label className="text-sm font-medium text-gray-700">
                        Password
                    </label>
                    <input
                        type="password"
                        className="mt-1 w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

        
                <button
                    onClick={handleLogin}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-md"
                >
                    Login
                </button>

        
                <p className="text-center text-sm text-gray-600 mt-5">
                    Don&apos;t have an account?{" "}
                    <Link
                        href="/signup"
                        className="text-yellow-600 font-semibold hover:underline"
                    >
                        Create account
                    </Link>
                </p>
            </div>
        </div>
    );
}
