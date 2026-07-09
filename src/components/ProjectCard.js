"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Github } from "@/components/Icons";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ type: "spring", stiffness: 100, damping: 15 }}
      className="group relative flex flex-col rounded-xl overflow-hidden glassmorphism-interactive h-full"
    >
      {/* Project Cover Image */}
      <div className="relative h-48 w-full overflow-hidden border-b border-zinc-800 bg-zinc-900/40">
        <Image
          src={`/images/projects/${project.id}.png`}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
          priority={project.id === "sales-intelligence-dashboard"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent opacity-60" />
        
        {/* Category Indicator Tag */}
        <span className="absolute top-4 left-4 inline-flex items-center px-2.5 py-0.5 rounded-md text-[10px] font-mono font-medium tracking-wide bg-zinc-950/90 text-accent-cyan border border-accent-cyan/20 backdrop-blur-md">
          {project.category}
        </span>
      </div>

      {/* Project Content */}
      <div className="flex flex-col flex-grow p-6">
        <div className="flex-grow">
          <div className="text-[10px] font-mono text-zinc-500 mb-1">{project.date}</div>
          <h3 className="text-lg font-bold text-zinc-100 group-hover:text-accent-cyan transition-colors duration-200">
            {project.title}
          </h3>
          <p className="text-xs text-zinc-400 mt-2 line-clamp-3 leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Tech Stack Badges */}
        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded text-[9px] font-mono bg-zinc-900/50 text-zinc-400 border border-zinc-800/80"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs">
          <Link
            href={`/projects/${project.id}`}
            className="flex items-center gap-1.5 font-mono text-zinc-300 hover:text-accent-cyan transition-colors group/link"
          >
            Read Case Study
            <ArrowRight size={13} className="transition-transform duration-200 group-hover/link:translate-x-1" />
          </Link>

          <div className="flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-zinc-200 transition-colors p-1"
                aria-label="GitHub Repository"
              >
                <Github size={16} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-accent-cyan transition-colors p-1"
                aria-label="Live Demo Link"
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
