// components/HeroSection.tsx
'use client';
import Image from "next/image";

export default function HeroSection() {
    return (
        <section className="relative h-screen w-full bg-cover bg-center flex items-center justify-center text-white" style={{ backgroundImage: "url('/bg.jpg')" }}>
            <div className="absolute inset-0 bg-black/40 z-0" /> {/* optional overlay */}

            <div className="relative z-10 flex flex-col items-center text-center px-4">
                {/* Header Text */}
                <h1 className="text-6xl md:text-8xl font-bold leading-tight text-white">
                    <span className="stroke-text">BeCar</span>
                    <Image
                        src="/bottle.png" // your bottle image
                        alt="TwinSloth Bottle"
                        width={150}
                        height={300}
                        className="inline-block mx-2 align-middle"
                    />
                    <span className="stroke-text">eful</span>
                </h1>

                {/* Subtext */}
                <p className="mt-4 text-lg md:text-xl font-light">Water, Pure and Simple</p>

                {/* Button */}
                <button className="mt-6 px-6 py-3 bg-white text-black rounded-md font-medium hover:bg-gray-100 transition">
                    Buy now
                </button>
            </div>

            <style jsx>{`
        .stroke-text {
          color: transparent;
          -webkit-text-stroke: 2px white;
          text-stroke: 2px white;
        }
      `}</style>
        </section>
    );
}
