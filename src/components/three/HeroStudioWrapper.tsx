"use client";

import dynamic from "next/dynamic";

const HeroStudio3D = dynamic(() => import("./HeroStudio3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[310px] w-full items-center justify-center rounded-3xl border border-navy/10 bg-gradient-to-br from-[#EFECE4] to-[#E6DEC9] sm:h-[420px] lg:h-[490px]">
      <div className="text-center">
        <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
        <p className="text-xs font-medium tracking-widest text-navy/70 uppercase">
          Loading 3D Studio
        </p>
      </div>
    </div>
  ),
});

export default function HeroStudioWrapper() {
  return <HeroStudio3D />;
}
