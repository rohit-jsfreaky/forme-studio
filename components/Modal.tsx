"use client";

import React, { memo, useCallback, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import type { ModalFormValues } from "@/lib/types";
import { MODAL_LOADING_MESSAGE, MODAL_SUCCESS_MESSAGE } from "@/lib/constants";

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 0.2, ease: "easeIn" as const },
  },
};

const shakeVariants = {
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

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const Modal = ({ isOpen, onClose }: ModalProps) => {
  const [mounted, setMounted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [shouldShake, setShouldShake] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ModalFormValues>();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setSubmitting(false);
      setSubmitted(false);
      reset();
    }
  }, [isOpen, reset]);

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

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/40 backdrop-blur-sm p-4"
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="bg-cream w-full max-w-md p-8 relative"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-taupe hover:text-ink transition-colors text-xl leading-none"
              aria-label="Close modal"
            >
              &times;
            </button>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-8"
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
              <>
                <h3 className="text-[28px] font-serif italic mb-6">
                  Get in touch
                </h3>
                <form
                  onSubmit={handleSubmit(onSubmit, onError)}
                  className="space-y-5"
                >
                  <div>
                    <label className="text-[11px] uppercase tracking-widest text-taupe block mb-2">
                      Name
                    </label>
                    <input
                      {...register("name", { required: true })}
                      className={`w-full bg-transparent border-0 border-b-[0.5px] py-3 focus:ring-0 transition-colors text-[14px] ${
                        errors.name
                          ? "border-red-400"
                          : "border-rule focus:border-ink"
                      }`}
                      type="text"
                    />
                    {errors.name && (
                      <span className="text-[11px] text-red-400 mt-1 block">
                        Name is required
                      </span>
                    )}
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-widest text-taupe block mb-2">
                      Email
                    </label>
                    <input
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Invalid email format",
                        },
                      })}
                      className={`w-full bg-transparent border-0 border-b-[0.5px] py-3 focus:ring-0 transition-colors text-[14px] ${
                        errors.email
                          ? "border-red-400"
                          : "border-rule focus:border-ink"
                      }`}
                      type="email"
                    />
                    {errors.email && (
                      <span className="text-[11px] text-red-400 mt-1 block">
                        {errors.email.message}
                      </span>
                    )}
                  </div>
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
                      className={`w-full bg-transparent border-0 border-b-[0.5px] py-3 focus:ring-0 transition-colors text-[14px] ${
                        errors.phone
                          ? "border-red-400"
                          : "border-rule focus:border-ink"
                      }`}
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
                      Message
                    </label>
                    <textarea
                      {...register("message")}
                      rows={3}
                      className="w-full bg-transparent border-0 border-b-[0.5px] border-rule py-3 focus:ring-0 focus:border-ink transition-colors text-[14px]"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={submitting}
                    variants={shakeVariants}
                    animate={shouldShake ? "shake" : undefined}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="text-[13px] text-ink hover:text-taupe transition-colors pt-4 disabled:opacity-50"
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
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default memo(Modal);
