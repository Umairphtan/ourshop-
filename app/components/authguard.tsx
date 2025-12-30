"use client";

import { useAuth } from "../context/authcontext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AuthGuard({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!user) router.push("/signup");
    }, [user]);

    if (!user) return null;

    return <>{children}</>;
}
