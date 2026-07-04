"use client";

import React, { memo, useCallback, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { PROJECT_ROWS, SECTION_IDS } from "@/lib/constants";
import type { Project } from "@/lib/types";
import Drawer from "./Drawer";

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
} as const;

const aspectMap = {
  video: "aspect-video",
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  tall: "aspect-[2/5]",
} as const;

const ProjectCard = memo(({ project, large }: { project: Project; large?: boolean }) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="cursor-pointer"
    >
      <div
        className={`${aspectMap[project.aspect]} ${
          project.aspect === "portrait" || project.aspect === "square"
            ? "bg-putty"
            : "bg-rule"
        } overflow-hidden relative`}
      >
        <Image
          src={project.imageUrl}
          alt={project.imageAlt}
          fill
          sizes={large ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, 38vw"}
          className="object-cover"
        />
      </div>
      <div className="mt-6">
        <h3
          className={`${
            large ? "text-[22px]" : "text-[18px]"
          } font-serif italic`}
        >
          {project.number} &mdash; {project.title}
        </h3>
        <p className="text-[11px] uppercase tracking-widest text-taupe mt-2">
          {project.category}
        </p>
      </div>
    </motion.div>
  );
});

ProjectCard.displayName = "ProjectCard";

const SelectedWork = () => {
  const ref = React.useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [drawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  return (
    <section
      ref={ref}
      id={SECTION_IDS.work}
      className="py-40 max-w-[1320px] mx-auto px-8"
    >
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="mb-12"
      >
        <span className="text-[11px] uppercase tracking-[0.2em] text-taupe">
          Selected Portfolio
        </span>
      </motion.div>

      {/* Row 1: large-small */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="flex flex-col md:flex-row gap-8 mb-16"
      >
        <div className="w-full md:w-[60%]">
          <ProjectCard project={PROJECT_ROWS[0].projects[0]} large />
        </div>
        <div className="w-full md:w-[38%] md:mt-24">
          <ProjectCard project={PROJECT_ROWS[0].projects[1]} large />
        </div>
      </motion.div>

      {/* Row 2: three-equal */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="flex flex-col md:flex-row justify-between gap-8 mb-16"
      >
        {PROJECT_ROWS[1].projects.map((project) => (
          <div key={project.number} className="w-full md:w-[31%]">
            <ProjectCard project={project} />
          </div>
        ))}
      </motion.div>

      {/* Row 3: small-large */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="flex flex-col md:flex-row gap-8 items-end"
      >
        <div className="w-full md:w-[38%]">
          <ProjectCard project={PROJECT_ROWS[2].projects[0]} large />
        </div>
        <div className="w-full md:w-[60%]">
          <ProjectCard project={PROJECT_ROWS[2].projects[1]} large />
        </div>
      </motion.div>

      <div className="mt-20">
        <button
          onClick={openDrawer}
          className="text-[13px] text-taupe hover:text-ink transition-colors border-b-[0.5px] border-transparent hover:border-ink pb-1 inline-block"
        >
          View all projects &rarr;
        </button>
      </div>

      <Drawer isOpen={drawerOpen} onClose={closeDrawer} title="All Projects">
        <div className="space-y-8">
          {PROJECT_ROWS.flatMap((row) =>
            row.projects.map((project) => (
              <div
                key={project.number}
                className="border-b-[0.5px] border-rule pb-6"
              >
                <span className="text-[11px] uppercase tracking-widest text-taupe block mb-2">
                  {project.category}
                </span>
                <h4 className="text-[20px] font-serif italic">
                  {project.number} &mdash; {project.title}
                </h4>
                <p className="text-[13px] text-taupe mt-2">
                  {project.imageAlt}
                </p>
              </div>
            ))
          )}
        </div>
      </Drawer>
    </section>
  );
};

export default memo(SelectedWork);
