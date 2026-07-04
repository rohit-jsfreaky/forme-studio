"use client";

import React, { memo } from "react";
import { FOOTER_COLUMNS } from "@/lib/constants";

const Footer = () => {
  return (
    <footer className="w-full border-t-[0.5px] border-rule">
      <div className="flex flex-col md:flex-row justify-between items-center px-8 py-12 max-w-full">
        {FOOTER_COLUMNS.map((col, i) => (
          <div
            key={i}
            className={`text-[0.6875rem] font-sans uppercase tracking-[0.1em] ${
              i === 0 ? "text-ink" : "text-taupe"
            } ${i > 0 ? "mt-4 md:mt-0" : ""}`}
          >
            {col.text}
            {col.highlight && <span className="text-ink">{col.highlight}</span>}
          </div>
        ))}
      </div>
    </footer>
  );
};

export default memo(Footer);
