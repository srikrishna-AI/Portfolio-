"use client";

import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Calendar, Layers, CheckCircle2, ChevronRight, Terminal as TerminalIcon } from "lucide-react";
import { Github } from "@/components/Icons";
import projectsData from "@/data/projects.json";

export default function ProjectDetailClient({ id }) {
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-950 py-12 md:py-20 bg-dot-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-accent-cyan transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Showcase
          </Link>
        </motion.div>

        {/* Case Study Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 space-y-4"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-zinc-900 text-accent-cyan border border-accent-cyan/20">
                {project.category}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
                <Calendar size={12} />
                {project.date}
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gradient leading-tight">
              {project.title}
            </h1>
            <p className="text-lg text-zinc-300 font-medium leading-relaxed">
              {project.subtitle}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-4 flex gap-4 lg:justify-end lg:pt-4"
          >
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800/60 hover:border-zinc-500 text-sm font-semibold text-zinc-200 transition-all"
              >
                <Github size={16} />
                Source Code
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 hover:bg-white text-sm font-bold text-zinc-950 hover:shadow-lg hover:shadow-white/5 transition-all"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}
          </motion.div>
        </div>

        {/* Project Cover Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative h-[250px] sm:h-[350px] lg:h-[450px] w-full rounded-2xl overflow-hidden glassmorphism p-2 mb-16 border border-zinc-800/80 shadow-2xl"
        >
          <div className="relative w-full h-full rounded-xl overflow-hidden bg-zinc-900">
            <Image
              src={`/images/projects/${project.id}.png`}
              alt={project.title}
              fill
              className="object-cover opacity-90"
              priority
            />
          </div>
        </motion.div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Problem, Approach, Result */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* The Problem */}
            <motion.section 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h2 className="text-xl font-bold text-zinc-100 border-b border-zinc-900 pb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                The Problem
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                {project.problem}
              </p>
            </motion.section>

            {/* The Approach */}
            <motion.section 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h2 className="text-xl font-bold text-zinc-100 border-b border-zinc-900 pb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-indigo" />
                The Approach
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                {project.approach}
              </p>
            </motion.section>

            {/* Key Outcomes & Result */}
            <motion.section 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4 bg-zinc-900/10 border border-zinc-900/60 rounded-xl p-5 md:p-6"
            >
              <h2 className="text-xl font-bold text-zinc-100 pb-1 flex items-center gap-2">
                <CheckCircle2 className="text-accent-cyan" size={20} />
                Results & Impact
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                {project.result}
              </p>
            </motion.section>

            {/* Future Enhancements */}
            <motion.section 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h2 className="text-xl font-bold text-zinc-100 border-b border-zinc-900 pb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                What I&apos;d Improve Next
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed font-mono">
                {project.nextSteps}
              </p>
            </motion.section>
          </div>

          {/* Right Column: Tech Stack & Code Preview */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Tech Stack Group */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glassmorphism rounded-xl p-6 border border-zinc-800/80"
            >
              <h3 className="text-sm font-bold text-zinc-300 font-mono tracking-wider uppercase mb-4 flex items-center gap-2">
                <Layers size={14} className="text-accent-indigo" />
                Technologies Applied
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-zinc-950 border border-zinc-800 text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Mock IDE Code Window */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-xl overflow-hidden border border-zinc-800 shadow-2xl bg-zinc-950/80 backdrop-blur-md"
            >
              {/* Window Bar Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-zinc-900 border-b border-zinc-800/60">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-zinc-800" />
                  <div className="w-3 h-3 rounded-full bg-zinc-800" />
                  <div className="w-3 h-3 rounded-full bg-zinc-800" />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
                  <TerminalIcon size={12} className="text-accent-cyan" />
                  snippet.py
                </div>
                <div className="w-10" />
              </div>

              {/* Code Panel */}
              <div className="p-5 font-mono text-2xs md:text-xs overflow-x-auto text-zinc-300 leading-relaxed bg-zinc-950/60 max-h-[350px]">
                <pre>
                  <code>{project.codeSnippet}</code>
                </pre>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Next Project CTA Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 pt-8 border-t border-zinc-900 flex justify-between items-center"
        >
          <Link
            href="/#projects"
            className="flex items-center gap-1 text-xs font-mono text-zinc-500 hover:text-accent-cyan transition-colors"
          >
            <ArrowLeft size={12} />
            Showcase
          </Link>

          <Link
            href="/"
            className="flex items-center gap-1 text-xs font-mono text-zinc-300 hover:text-accent-cyan transition-colors"
          >
            Go Home
            <ChevronRight size={12} />
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
