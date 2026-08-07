"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-bg-darker">
      {/* Background Image Container */}
      <div className="relative w-full overflow-hidden">
        {/* Proportional negative margin: exactly 15% of the width on ALL screens. This perfectly crops the buttons without touching the fighters' arms. */}
        <Image
          src="/images/hero_v2.png"
          alt="Winicius Ronan Personal Fight"
          width={1920}
          height={1080}
          priority
          className="w-full h-auto object-top -mb-[15%]"
        />
        {/* Light dark overlay so navbar is readable */}
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
        
        {/* FADE TO BLACK OVERLAY */}
        <div className="absolute inset-x-0 bottom-0 h-[20vw] bg-gradient-to-t from-bg-darker via-bg-darker/90 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-[3vw] bg-bg-darker z-10 pointer-events-none" />
      </div>
    </section>
  );
}
