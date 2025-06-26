// components/FloodWarningSection.tsx
import Image from "next/image";

export default function WaterSplash() {
    return (
        <section className="flex items-center justify-between px-6 md:px-20 py-20 bg-black text-white h-screen">
            {/* Left Text */}
            <div className="w-1/2">
                <h2 className="text-4xl md:text-5xl font-bold leading-snug">
                    You Might<br />Cause a<br />Flood.
                </h2>
            </div>

            {/* Right Image */}
            <div className="relative w-1/2 flex justify-center">
                <Image
                    src="/splash.png" // replace with your final composed bottle+water image
                    alt="Pouring Bottle"
                    width={400}
                    height={400}
                    className="transform rotate-[35deg]" // match the image tilt
                />
            </div>
        </section>
    );
}
