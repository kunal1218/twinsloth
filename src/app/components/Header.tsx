// components/Header.tsx
import Image from "next/image";

export default function Header() {
    return (
        <header className="w-full flex items-center justify-between px-6 py-3 bg-transparent">
            <div className="flex items-center">
                <Image
                    src="/logo.png" // replace with your actual logo path
                    alt="TwinSloth Logo"
                    width={120}
                    height={40}
                    priority
                />
            </div>
            <button className="bg-white text-black text-sm font-semibold px-5 py-2 rounded-full shadow">
                Just buy the bottle...
            </button>
        </header>
    );
}
