import Link from "next/link";
import AuthButton from "./AuthButton";

export default function NavBar() {
    return (
        <nav className="bg-brand text-white w-full
        py-4 px-8 flex justify-between items-center shadow-md">
            <h1 className="text-xl font-bold">Daily Journal</h1>
            <div className="flex gap-6 items-center">
                <Link href="/" className="hover:underline hover:text-gray-200 transition-colors">
                    Home
                </Link>
                <Link href="/thoughts" className="hover:underline hover:text-gray-200 transition-colors">
                    All Thoughts
                </Link>
                <AuthButton />
            </div>
        </nav>
    );
}