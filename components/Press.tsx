"use client";

import React, { memo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PRESS_PUBLICATIONS, PRESS_QUOTE } from "@/lib/constants";

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const Press = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-40 bg-pearl">
      <div className="max-w-[1320px] mx-auto px-8">
        <motion.span
          variants={sectionVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-[11px] uppercase tracking-[0.2em] text-taupe block mb-12 text-center"
        >
          As Seen In
        </motion.span>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-wrap justify-between items-center gap-8 md:gap-12 opacity-80"
        >
          {PRESS_PUBLICATIONS.map((pub) => (
            <motion.span
              key={pub.name}
              variants={itemVariants}
              className="text-[18px] md:text-[24px] font-serif italic"
            >
              {pub.name}
            </motion.span>
          ))}
        </motion.div>
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-20 text-center max-w-2xl mx-auto italic font-serif text-[20px] text-taupe"
        >
          {PRESS_QUOTE}
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Press);
