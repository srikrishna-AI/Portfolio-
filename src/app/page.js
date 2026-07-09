"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, 
  FileText, 
  Cpu, 
  Database, 
  Terminal, 
  BarChart3, 
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  Award
} from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";

import Hero3D from "@/components/Hero3D";
import Timeline from "@/components/Timeline";
import ProjectFilter from "@/components/ProjectFilter";
import ProjectCard from "@/components/ProjectCard";
import projectsData from "@/data/projects.json";

export default function Home() {
  const [filteredProjects, setFilteredProjects] = useState(projectsData);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const skillGroups = [
    {
      category: "Programming Languages",
      icon: <Terminal className="text-accent-cyan" size={18} />,
      skills: ["Python", "SQL"]
    },
    {
      category: "Machine Learning",
      icon: <Cpu className="text-accent-indigo" size={18} />,
      skills: [
        "Scikit-Learn",
        "Regression Models",
        "Classification",
        "Clustering (K-Means)",
        "Feature Engineering",
        "Predictive Modeling"
      ]
    },
    {
      category: "Data Analysis & Libraries",
      icon: <Database className="text-accent-cyan" size={18} />,
      skills: ["Pandas", "NumPy", "Exploratory Data Analysis (EDA)", "Data Cleaning", "Data Validation", "Statistical Analysis"]
    },
    {
      category: "BI & Visualization Tools",
      icon: <BarChart3 className="text-accent-indigo" size={18} />,
      skills: ["Power BI", "Streamlit", "Excel", "Plotly", "Tableau", "Matplotlib", "Seaborn"]
    },
    {
      category: "Tools & Platforms",
      icon: <Sparkles className="text-accent-cyan" size={18} />,
      skills: ["Jupyter Notebook", "Git / GitHub", "MySQL", "Docker", "AWS Services"]
    }
  ];

  return (
    <div className="relative w-full overflow-hidden">
      {/* SECTION 1: HERO */}
      <section id="home" className="relative min-h-[calc(100vh-112px)] flex items-center py-12 md:py-20">
        {/* WebGL Canvas Background */}
        <Hero3D />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Text Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/60 text-xs font-mono text-zinc-400 backdrop-blur-sm"
              >
                <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
                Available for Roles
              </motion.div>

              <div className="space-y-3">
                <motion.h1 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gradient"
                >
                  Sri Krishna <br />
                  <span className="text-gradient-accent">Garishapati</span>
                </motion.h1>

                <motion.h2
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.25 }}
                  className="text-xl sm:text-2xl font-semibold text-zinc-300 font-mono tracking-tight"
                >
                  Data Analyst & AI-ML Specialist
                </motion.h2>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl"
              >
                B.Tech graduate in AI & Machine Learning. Focused on turning complex raw business databases 
                into structured ETL pipelines, conducting exploratory data analysis, and building 
                premium dashboard reports (Power BI / Streamlit) to enable data-driven outcomes.
              </motion.p>

              {/* Call-to-actions */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <a
                  href="#projects"
                  className="px-6 py-3 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-white hover:shadow-lg hover:shadow-white/5 transition-all duration-200 flex items-center gap-1.5"
                >
                  Explore Showcase
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 rounded-lg border border-zinc-700 bg-zinc-900/40 hover:bg-zinc-800/40 hover:border-zinc-500 font-medium text-sm text-zinc-100 transition-all duration-200 flex items-center gap-1.5 backdrop-blur-sm"
                >
                  Download Resume
                  <FileText size={16} />
                </a>
              </motion.div>
            </div>

            {/* Hero Profile Photo Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-2xl overflow-hidden glassmorphism p-2 shadow-2xl shadow-cyan-500/5 group border border-zinc-700/60">
                <div className="relative w-full h-full rounded-xl overflow-hidden">
                  <Image
                    src="/images/profile.jpg"
                    alt="Sri Krishna Garishapati"
                    fill
                    sizes="(max-width: 768px) 256px, 320px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                  {/* Subtle glowing ring overlay */}
                  <div className="absolute inset-0 border border-white/10 rounded-xl" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PROJECTS SHOWCASE */}
      <section id="projects" className="relative py-20 md:py-28 border-t border-zinc-900 bg-zinc-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono font-semibold tracking-widest text-accent-cyan uppercase">
              Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient">
              Core Technical Projects
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Explore built pipelines, business intelligence dashboards, and machine learning models. 
              Filter by technologies or project domain below.
            </p>
          </div>

          {/* Client-side Filtering & Project Grid */}
          {mounted && (
            <div className="space-y-10">
              <ProjectFilter 
                projects={projectsData} 
                onFilterChange={setFilteredProjects} 
              />
              
              <motion.div 
                layout 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </AnimatePresence>
              </motion.div>

              {filteredProjects.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16 border border-dashed border-zinc-800 rounded-xl bg-zinc-900/10"
                >
                  <p className="text-zinc-500 text-sm font-mono">No projects found matching the selected filters.</p>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: SKILLS SCANNABILITY */}
      <section id="skills" className="relative py-20 md:py-28 border-t border-zinc-900 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono font-semibold tracking-widest text-accent-cyan uppercase">
              Skills Catalog
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient">
              Technical Competence
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Synthesized keywords aligned with database management, business visualization, 
              statistical calculations, and cloud deployment foundations.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillGroups.map((group, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glassmorphism rounded-xl p-6 flex flex-col h-full border border-zinc-800/60"
              >
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-zinc-800/80">
                  <div className="p-2 rounded-lg bg-zinc-900/80 border border-zinc-800/50">
                    {group.icon}
                  </div>
                  <h3 className="text-sm font-bold text-zinc-100 font-mono tracking-tight">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 flex-grow content-start">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-xs bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-accent-cyan hover:border-accent-cyan/30 transition-all font-sans"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: EDUCATION & EXPERIENCE */}
      <section id="experience" className="relative py-20 md:py-28 border-t border-zinc-900 bg-zinc-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono font-semibold tracking-widest text-accent-cyan uppercase">
              Timeline
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient">
              Education & Internships
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              A reverse-chronological view of academic accomplishments and verified technical internships.
            </p>
          </div>

          <Timeline />
        </div>
      </section>

      {/* SECTION 5: CONTACT */}
      <section id="contact" className="relative py-20 md:py-28 border-t border-zinc-900 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto glassmorphism border border-zinc-800 rounded-2xl p-8 md:p-12 relative overflow-hidden">
            {/* Ambient blur circle behind text */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent-cyan/5 rounded-full filter blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center text-center space-y-6">
              <span className="px-3 py-1 rounded-full border border-accent-indigo/20 bg-accent-indigo/5 text-[10px] font-mono font-semibold text-accent-indigo uppercase tracking-wider">
                Get in Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient">
                Let&apos;s Build Something Together
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
                I am actively seeking Data Analyst or AI-ML Associate positions. Feel free to reach out 
                to discuss potential opportunities, collaborative projects, or view my resume.
              </p>

              {/* Action grid for contacts */}
              <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
                <a
                  href="mailto:srikrishna.garishapati@gmail.com"
                  className="flex flex-col items-center gap-3 p-5 rounded-xl border border-zinc-800 bg-zinc-950/40 hover:bg-zinc-900/50 hover:border-accent-cyan/30 transition-all duration-200"
                >
                  <Mail className="text-accent-cyan" size={20} />
                  <span className="text-[11px] font-mono text-zinc-500 uppercase font-semibold">Email</span>
                  <span className="text-xs text-zinc-300 font-sans break-all max-w-full">srikrishna.garishapati</span>
                </a>

                <a
                  href="https://linkedin.com/in/sri-krishna-garishapati"
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center gap-3 p-5 rounded-xl border border-zinc-800 bg-zinc-950/40 hover:bg-zinc-900/50 hover:border-accent-cyan/30 transition-all duration-200"
                >
                  <Linkedin className="text-accent-cyan" size={20} />
                  <span className="text-[11px] font-mono text-zinc-500 uppercase font-semibold">LinkedIn</span>
                  <span className="text-xs text-zinc-300 font-sans">sri-krishna-garishapati</span>
                </a>

                <a
                  href="https://github.com/srikrishna-AI"
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center gap-3 p-5 rounded-xl border border-zinc-800 bg-zinc-950/40 hover:bg-zinc-900/50 hover:border-accent-cyan/30 transition-all duration-200"
                >
                  <Github className="text-accent-cyan" size={20} />
                  <span className="text-[11px] font-mono text-zinc-500 uppercase font-semibold">GitHub</span>
                  <span className="text-xs text-zinc-300 font-sans">srikrishna-AI</span>
                </a>
              </div>

              {/* CV Download CTA */}
              <div className="pt-4">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs uppercase tracking-wider font-mono transition-all duration-200"
                >
                  <FileText size={16} />
                  Download CV / Resume PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
