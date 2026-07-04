"use client";

import React, { memo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { STUDIO_CONTENT, SECTION_IDS } from "@/lib/constants";

const leftVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const rightVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, delay: 0.2 },
  },
};

const Studio = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id={SECTION_IDS.studio}
      className="py-40 max-w-[1320px] mx-auto px-8"
    >
      <div className="flex flex-col md:flex-row items-start">
        <motion.div
          variants={leftVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="w-full md:w-[45%]"
        >
          <span className="text-[11px] uppercase tracking-[0.2em] text-taupe block mb-8">
            {STUDIO_CONTENT.label}
          </span>
          <h2 className="text-[40px] sm:text-[52px] font-serif italic leading-tight mb-8">
            {STUDIO_CONTENT.heading}
          </h2>
          <div className="space-y-6 text-[15px] leading-relaxed text-taupe max-w-md">
            {STUDIO_CONTENT.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </motion.div>
        <div className="w-full md:w-[10%]" />
        <motion.div
          variants={rightVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="w-full md:w-[45%] mt-12 md:mt-0"
        >
          <div className="aspect-[3/4] bg-putty overflow-hidden relative">
            <Image
              src={STUDIO_CONTENT.imageUrl}
              alt={STUDIO_CONTENT.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Studio);
