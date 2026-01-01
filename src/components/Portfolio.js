"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Project 1",
      description: "Deskripsi singkat project ini. Klik buat detail lengkap!",
      fullDescription:
        "Ini project utama yang gue kerjain pake React dan Node.js. Fokus ke performa, UX, dan struktur code yang scalable.",
      techStack: ["React", "Node.js"],
      date: "2023",
      liveLink: "https://example.com",
      repoLink: "https://github.com/username/project1",
    },
    {
      title: "Project 2",
      description: "Project kedua dengan konsep dan desain yang konsisten.",
      fullDescription:
        "Project lanjutan dengan pendekatan clean UI dan performa yang lebih matang.",
      techStack: ["Next.js", "Tailwind"],
      date: "2024",
      liveLink: "https://example.com",
      repoLink: "https://github.com/username/project2",
    },
  ];

  return (
    <section className="min-h-screen py-24 px-6 bg-[#0a1128]">
      <div className="max-w-5xl mx-auto">
        {/* TITLE */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-20 text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Portfolio
        </motion.h2>

        {/* PROJECT LIST */}
        <div className="flex flex-col items-center gap-24">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -6,
                boxShadow: "0 20px 40px rgba(64,224,208,0.25)",
              }}
              onClick={() => setSelectedProject(project)}
              className="
                cursor-pointer
                rounded-full
                px-10 py-8
                bg-[#0f1b3d]
                border border-[#20B2AA]/40
                w-full max-w-lg
                flex flex-col items-center
                text-center
                transition-all
              "
            >
              <h3 className="text-xl font-bold mb-3 text-[#40E0D0]">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-4 text-sm leading-relaxed max-w-sm">
                {project.description}
              </p>

              <p className="text-sm text-[#40E0D0] mb-4 font-medium">
                Tech Stack: {project.techStack.join(" • ")}
              </p>

              {/* LINK DEPLOY (TEXT ONLY) */}
              <a
                href={project.liveLink}
                target="_blank"
                onClick={(e) => e.stopPropagation()}
                className="
                  text-sm
                  text-[#40E0D0]
                  hover:underline
                  hover:text-[#20B2AA]
                  transition
                  mb-3
                "
              >
                🔗 View Live Project
              </a>

              <p className="text-xs text-gray-400">
                Completed: {project.date}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl p-8 bg-[#001F3F]"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-5 text-3xl text-[#40E0D0]"
              >
                ×
              </button>

              <h3 className="text-3xl font-bold mb-4 text-[#40E0D0]">
                {selectedProject.title}
              </h3>

              <p className="text-gray-200 mb-6 leading-relaxed">
                {selectedProject.fullDescription}
              </p>

              <div className="flex gap-6 text-sm">
                <a
                  href={selectedProject.liveLink}
                  target="_blank"
                  className="text-[#40E0D0] hover:underline hover:text-[#20B2AA]"
                >
                  🌐 Live Deploy
                </a>
                <a
                  href={selectedProject.repoLink}
                  target="_blank"
                  className="text-[#40E0D0] hover:underline hover:text-[#20B2AA]"
                >
                  📁 GitHub Repo
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
