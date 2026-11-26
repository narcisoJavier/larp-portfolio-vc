"use client";
import React, { memo } from 'react';
import {
  HeroSection,
  AboutSection,
  ProjectsSection,
  SkillsSection,
  TimelineSection,
  ContactSection,
  FooterSection,
} from '@/components/sections';

export const Sections = memo(function Sections() {
  return (
    <div className="relative w-full flex flex-col">
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <AboutSection />
      <TimelineSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
});

export default Sections;
