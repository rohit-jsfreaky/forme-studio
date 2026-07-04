"use client";

import React, { memo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PULL_QUOTE } from "@/lib/constants";

const quoteVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const PullQuote = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-40 bg-white/30">
      <div className="max-w-[1320px] mx-auto px-8">
        <motion.blockquote
          variants={quoteVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-[28px] sm:text-[32px] md:text-[48px] font-serif italic leading-tight text-center max-w-4xl mx-auto"
        >
          {PULL_QUOTE}
        </motion.blockquote>
      </div>
    </section>
  );
};

export default memo(PullQuote);
