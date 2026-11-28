"use client";
import type { Variants } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
};

export const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.44, ease: EDITORIAL_EASE },
  },
};

export const immediateCardVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: EDITORIAL_EASE },
  },
};

export const headingVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: EDITORIAL_EASE },
  },
};

export const stampTransitionVariants: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.34, ease: EDITORIAL_EASE },
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.99,
    transition: { duration: 0.18, ease: EDITORIAL_EASE },
  },
};

export const leadFlapVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: EDITORIAL_EASE },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.16, ease: EDITORIAL_EASE },
  },
};

export const sectionRevealVariants: Variants = {
  hidden: { opacity: 1, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EDITORIAL_EASE },
  },
};

export interface PinnedRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
}

export interface UnifiedProject {
  title: string;
  description: string;
  language?: string;
  url?: string;
  stars?: number;
  forks?: number;
  source: 'resume' | 'github';
  role?: string;
  featured?: boolean;
}
