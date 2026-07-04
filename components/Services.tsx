"use client";

import React, { memo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SERVICES } from "@/lib/constants";

const labelVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const rowVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
} as const;

const Services = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-40 max-w-[1320px] mx-auto px-8">
      <div className="flex flex-col md:flex-row">
        <motion.div
          variants={labelVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="w-full md:w-[30%] mb-12 md:mb-0"
        >
          <div className="sticky top-32">
            <span className="text-[11px] uppercase tracking-[0.2em] text-taupe">
              What We Do
            </span>
            <div className="w-[1px] h-[200px] bg-rule mt-8 hidden md:block" />
          </div>
        </motion.div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="w-full md:w-[70%]"
        >
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.number}
              variants={rowVariants}
              className={`flex flex-col md:flex-row justify-between items-start py-10 border-t-[0.5px] border-rule ${
                i === SERVICES.length - 1 ? "border-b-[0.5px]" : ""
              }`}
            >
              <span className="text-[11px] uppercase tracking-widest text-taupe mb-4 md:mb-0">
                {service.number}
              </span>
              <h3 className="text-[28px] sm:text-[32px] font-serif italic md:w-1/2">
                {service.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-taupe max-w-[240px]">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Services);
