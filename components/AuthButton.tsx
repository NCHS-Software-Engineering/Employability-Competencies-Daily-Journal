"use client";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function AuthButton() {
    const router = useRouter();
    const {data: session, isPending} = authClient.useSession();

    // Still checking for a session
    if (isPending) return null;

    return session ? (
        <button
            onClick={() =>
                {
                    authClient.signOut({
                        fetchOptions: { onSuccess: () => router.refresh()},
                    })
                }
            }
            className="bg-white text-brand px-3 py-1 rounded-md font-semibold hover:bg-gray-200 transition-colors cursor-pointer"
        >
            Sign Out
        </button>
    ) : (
        <button
            onClick={() =>
                {
                    authClient.signIn.social({
                        provider: "google", "callbackURL" : "/"
                    })
                }
            }
            className="bg-white text-brand px-3 py-1 rounded-md font-semibold hover:bg-gray-200 transition-colors cursor-pointer"
        >
            Sign In
        </button>
    )
}