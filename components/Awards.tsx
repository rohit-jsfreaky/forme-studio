"use client";

import React, { memo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { AWARDS } from "@/lib/constants";

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const Awards = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-40 max-w-[1320px] mx-auto px-8 border-t-[0.5px] border-rule"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="flex flex-col md:flex-row justify-between gap-12"
      >
        {AWARDS.map((award) => (
          <motion.div key={award.label} variants={itemVariants} className="flex-1">
            <span className="text-[11px] uppercase tracking-widest text-taupe block mb-4">
              {award.label}
            </span>
            <span className="text-[20px] font-serif italic">{award.title}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default memo(Awards);
