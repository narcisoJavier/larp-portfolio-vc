"use client";
import React from 'react';
import Sections from '@/components/ui/Sections';
import StudioTopNav from '@/components/ui/StudioTopNav';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#E6EAE6] text-[#151E1C] flex flex-col lg:pl-[68px]">
      <StudioTopNav />
      <main id="main-content" className="relative flex-1 flex flex-col">
        <Sections />
      </main>
    </div>
  );
}
