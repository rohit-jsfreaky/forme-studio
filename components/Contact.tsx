"use client";

import React, { memo, useRef, useCallback, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import {
  CONTACT_HEADING,
  CONTACT_DESCRIPTION,
  CONTACT_INFO,
  SECTION_IDS,
  MODAL_LOADING_MESSAGE,
  MODAL_SUCCESS_MESSAGE,
} from "@/lib/constants";
import type { ContactFormValues } from "@/lib/types";

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const formVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, delay: 0.2 },
  },
};

const shakeKeyframes = {
  shake: {
    x: [0, -8, 8, -6, 6, -3, 3, 0],
    transition: { duration: 0.5 },
  },
};

const checkmarkVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const tooltipVariants = {
  hidden: { opacity: 0, y: 4 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};

const PhoneLink = memo(({ value, href }: { value: string; href: string }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <span className="relative inline-block">
      <a
        href={href}
        className="text-[20px] font-serif italic hover:text-taupe transition-colors"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {value}
      </a>
      <motion.span
        variants={tooltipVariants}
        initial="hidden"
        animate={hovered ? "visible" : "hidden"}
        className="absolute -top-8 left-0 text-[10px] uppercase tracking-wider text-taupe bg-cream px-2 py-1 border-[0.5px] border-rule whitespace-nowrap pointer-events-none hidden md:block"
      >
        Click to call
      </motion.span>
    </span>
  );
});

PhoneLink.displayName = "PhoneLink";

const EmailLink = memo(({ value, href }: { value: string; href: string }) => (
  <a
    href={href}
    className="text-[20px] font-serif italic hover:text-taupe transition-colors relative group"
  >
    <span className="relative">
      {value}
      <span className="absolute bottom-0 left-0 w-0 h-[0.5px] bg-taupe group-hover:w-full transition-all duration-300" />
    </span>
  </a>
));

EmailLink.displayName = "EmailLink";

const Contact = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [shouldShake, setShouldShake] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>();

  const onSubmit = useCallback(() => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  }, []);

  const onError = useCallback(() => {
    setShouldShake(true);
    setTimeout(() => setShouldShake(false), 600);
  }, []);

  const inputClasses = (hasError: boolean) =>
    `w-full bg-transparent border-0 border-b-[0.5px] py-4 focus:ring-0 transition-colors text-[14px] ${
      hasError ? "border-red-400" : "border-rule focus:border-ink"
    }`;

  return (
    <section
      ref={ref}
      id={SECTION_IDS.contact}
      className="py-40 max-w-[1320px] mx-auto px-8 bg-white/10"
    >
      <div className="flex flex-col md:flex-row gap-20">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="w-full md:w-[60%]"
        >
          <h2 className="text-[48px] sm:text-[64px] font-serif italic mb-12">
            {CONTACT_HEADING}
          </h2>
          <div className="mb-16">
            <p className="text-[16px] text-taupe max-w-md mb-12">
              {CONTACT_DESCRIPTION}
            </p>
            <div className="space-y-6">
              {CONTACT_INFO.map((info) => (
                <div key={info.label}>
                  <span className="text-[11px] uppercase tracking-widest text-taupe block">
                    {info.label}
                  </span>
                  {info.type === "email" && info.href ? (
                    <EmailLink value={info.value} href={info.href} />
                  ) : info.type === "phone" && info.href ? (
                    <PhoneLink value={info.value} href={info.href} />
                  ) : (
                    <span className="text-[20px] font-serif italic">
                      {info.value}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={formVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="w-full md:w-[40%]"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <svg
                className="w-16 h-16 mx-auto mb-6"
                viewBox="0 0 52 52"
                fill="none"
              >
                <circle
                  cx="26"
                  cy="26"
                  r="24"
                  stroke="#5a7a5a"
                  strokeWidth="1.5"
                  fill="none"
                />
                <motion.path
                  variants={checkmarkVariants}
                  initial="hidden"
                  animate="visible"
                  d="M16 26l7 7 13-13"
                  stroke="#5a7a5a"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="text-[15px] text-ink font-serif italic">
                {MODAL_SUCCESS_MESSAGE}
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit, onError)}
              className="space-y-8"
            >
              <div>
                <label className="text-[11px] uppercase tracking-widest text-taupe block mb-2">
                  Full Name
                </label>
                <input
                  {...register("fullName", { required: true })}
                  className={inputClasses(!!errors.fullName)}
                  type="text"
                />
                {errors.fullName && (
                  <span className="text-[11px] text-red-400 mt-1 block">
                    Full name is required
                  </span>
                )}
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-widest text-taupe block mb-2">
                  Email Address
                </label>
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Invalid email format",
                    },
                  })}
                  className={inputClasses(!!errors.email)}
                  type="email"
                />
                {errors.email && (
                  <span className="text-[11px] text-red-400 mt-1 block">
                    {errors.email.message}
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-taupe block mb-2">
                    Phone
                  </label>
                  <input
                    {...register("phone", {
                      pattern: {
                        value: /^[+]?[\d\s()-]{7,}$/,
                        message: "Invalid phone format",
                      },
                    })}
                    className={inputClasses(!!errors.phone)}
                    type="tel"
                  />
                  {errors.phone && (
                    <span className="text-[11px] text-red-400 mt-1 block">
                      {errors.phone.message}
                    </span>
                  )}
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-taupe block mb-2">
                    Project Type
                  </label>
                  <input
                    {...register("projectType")}
                    className={inputClasses(false)}
                    type="text"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-widest text-taupe block mb-2">
                  Brief
                </label>
                <textarea
                  {...register("brief")}
                  className={inputClasses(false)}
                  rows={4}
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-widest text-taupe block mb-2">
                  Referral
                </label>
                <input
                  {...register("referral")}
                  className={inputClasses(false)}
                  type="text"
                />
              </div>
              <motion.button
                type="submit"
                disabled={submitting}
                variants={shakeKeyframes}
                animate={shouldShake ? "shake" : undefined}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="text-[13px] text-ink hover:text-taupe transition-colors pt-8 disabled:opacity-50"
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <span className="inline-block w-3 h-3 border border-ink border-t-transparent animate-spin" />
                    {MODAL_LOADING_MESSAGE}
                  </span>
                ) : (
                  "Send enquiry \u2192"
                )}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Contact);
