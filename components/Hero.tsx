"use client";

import React, { memo, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { HERO } from "@/lib/constants";

const subtitleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.8 } },
};

const descriptionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 1.4 } },
} as const;

const Hero = () => {
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headingRef.current) return;
    const words = headingRef.current.querySelectorAll(".hero-word");

    const tl = gsap.timeline();
    tl.from(words, {
      y: 120,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.15,
      delay: 0.2,
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section className="h-screen flex flex-col justify-center max-w-[1320px] mx-auto px-8 pt-20">
      <motion.span
        variants={subtitleVariants}
        initial="hidden"
        animate="visible"
        className="text-[11px] uppercase tracking-[0.2em] text-taupe mb-12"
      >
        {HERO.subtitle}
      </motion.span>
      <div ref={headingRef} className="relative">
        {HERO.lines.map((line, i) => (
          <h1
            key={i}
            className="text-[72px] sm:text-[96px] md:text-[120px] font-serif italic leading-[0.9] overflow-hidden"
            style={{ marginLeft: line.marginLeft, marginTop: i > 0 ? "1rem" : 0 }}
          >
            <span className="hero-word inline-block">{line.text}</span>
          </h1>
        ))}
      </div>
      <motion.div
        variants={descriptionVariants}
        initial="hidden"
        animate="visible"
        className="mt-24 max-w-lg"
        style={{ marginLeft: "15%" }}
      >
        <p className="text-[14px] leading-relaxed text-taupe">
          {HERO.description}
        </p>
      </motion.div>
    </section>
  );
};

export default memo(Hero);
