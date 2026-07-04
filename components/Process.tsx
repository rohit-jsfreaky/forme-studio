"use client";

import React, { memo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { PROCESS_STEPS, PROCESS_IMAGE, SECTION_IDS } from "@/lib/constants";

const labelVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

const stepVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
} as const;

const imageVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, delay: 0.3 },
  },
};

const Process = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id={SECTION_IDS.process}
      className="py-40 max-w-[1320px] mx-auto px-8"
    >
      <div className="flex flex-col md:flex-row">
        {/* Left */}
        <motion.div
          variants={labelVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="w-full md:w-[20%] mb-12 md:mb-0 relative"
        >
          <span className="text-[11px] uppercase tracking-[0.2em] text-taupe md:rotate-90 md:origin-left md:absolute top-0 left-0 whitespace-nowrap">
            How We Work
          </span>
        </motion.div>

        {/* Center */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="w-full md:w-[55%]"
        >
          <div className="space-y-24">
            {PROCESS_STEPS.map((step) => (
              <motion.div key={step.number} variants={stepVariants} className="relative">
                <span className="absolute -top-12 -left-8 text-[120px] font-serif text-rule/40 select-none pointer-events-none">
                  {step.number}
                </span>
                <h4 className="text-[28px] font-serif italic relative z-10">
                  {step.title}
                </h4>
                <p className="text-[14px] text-taupe mt-4 max-w-md">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="w-full md:w-[25%] mt-20 md:mt-0"
        >
          <div className="aspect-[2/5] bg-rule overflow-hidden relative">
            <Image
              src={PROCESS_IMAGE.url}
              alt={PROCESS_IMAGE.alt}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Process);
