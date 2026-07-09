"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Briefcase, Award, ChevronDown, ChevronUp, Link as LinkIcon } from "lucide-react";

export default function Timeline() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const timelineData = [
    {
      type: "education",
      title: "B.Tech in Artificial Intelligence & Machine Learning",
      institution: "PBR Visvodaya Institute of Technology and Science",
      location: "Kavali, Andhra Pradesh",
      duration: "Oct 2022 – Apr 2026",
      result: "CGPA: 8.76 / 10.0",
      description: "Focused on core AI/ML subjects including Data Structures, Database Management, Machine Learning Algorithms, Python programming, and statistical modeling. Actively participated in technical clubs and projects.",
      highlights: [
        "Specialized coursework in Machine Learning, Deep Learning, and Computer Vision.",
        "Maintained a strong academic record with CGPA of 8.76/10.0.",
        "Expected graduation: April 2026."
      ]
    },
    {
      type: "internship",
      title: "AWS Cloud Practitioner Intern",
      institution: "TheSmartBridge",
      location: "Remote",
      duration: "May 2025 – Aug 2025 (4 mos)",
      result: "AWS Cloud Fundamentals",
      description: "Acquired fundamental cloud knowledge focusing on security, architecture, pricing, and support, with hands-on practice deploying simple full-stack services.",
      highlights: [
        "Configured secure and scalable application hosting using Amazon EC2 instances and VPC networking.",
        "Managed database services with Amazon RDS and file storage using S3 bucket policy controls.",
        "Earned AWS cloud skills verified by completion certificate (PBR_SB_INTERNSHIP_CERTIFICATE)."
      ],
      certificateUrl: "/resume.pdf" // Using resume as a default downloadable link
    },
    {
      type: "internship",
      title: "AI & Data Analytics Intern",
      institution: "Edunet Foundation",
      location: "Remote (TechSaksham Program)",
      duration: "Nov 2024 – Jan 2025 (3 mos)",
      result: "TechSaksham Credentials",
      description: "Consolidated program covering machine learning implementations, data visualization pipelines, and core Python scripting, backed by IBM and Microsoft frameworks.",
      highlights: [
        "Built and evaluated regression and classification models using Scikit-Learn for predictive analytics.",
        "Conducted extensive Exploratory Data Analysis (EDA) using Pandas, NumPy, and Seaborn for business metrics.",
        "Earned 'AI: Transformative Learning with TechSaksham' credential for machine learning foundations."
      ],
      certificateUrl: "/resume.pdf"
    },
    {
      type: "education",
      title: "Intermediate (12th) — MPC",
      institution: "Sri Venkateswara Junior College",
      location: "Porumamilla, Andhra Pradesh (APBIE)",
      duration: "Jul 2020 – Mar 2022",
      result: "Percentage: 91.4%",
      description: "Completed higher secondary education majoring in Mathematics, Physics, and Chemistry (MPC) under the Andhra Pradesh Board of Intermediate Education.",
      highlights: [
        "Secured a highly competitive score of 91.4%.",
        "Developed solid analytical and mathematical foundations, paving the way for B.Tech in AI/ML."
      ]
    }
  ];

  const handleToggle = (index) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <div className="relative">
      {/* Central line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent-cyan via-accent-indigo to-zinc-800/20 transform -translate-x-[1px]" />

      <motion.div 
        className="space-y-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {timelineData.map((item, index) => {
          const isLeft = index % 2 === 0;
          const Icon = item.type === "education" ? GraduationCap : Briefcase;
          const isExpanded = expandedIndex === index;

          return (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className={`relative flex flex-col md:flex-row items-start ${
                isLeft ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Dot Icon */}
              <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full border border-zinc-700 bg-zinc-950 flex items-center justify-center transform -translate-x-1/2 z-10 shadow-lg shadow-black/80 ring-4 ring-zinc-900/50">
                <Icon size={14} className={item.type === "education" ? "text-accent-cyan" : "text-accent-indigo"} />
              </div>

              {/* Card Container */}
              <div className={`w-full pl-12 md:pl-0 md:w-1/2 ${isLeft ? "md:pr-12" : "md:pl-12"}`}>
                <div 
                  onClick={() => handleToggle(index)}
                  className="glassmorphism-interactive rounded-xl p-5 cursor-pointer select-none"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-zinc-800/80 text-zinc-300 border border-zinc-700/60 mb-3">
                        <Award size={10} className={item.type === "education" ? "text-accent-cyan" : "text-accent-indigo"} />
                        {item.result}
                      </span>
                      <h3 className="text-base font-bold text-zinc-100 hover:text-accent-cyan transition-colors duration-200">
                        {item.title}
                      </h3>
                      <p className="text-sm font-semibold text-zinc-400 mt-1">{item.institution}</p>
                      <div className="flex flex-wrap items-center gap-x-3 text-xs text-zinc-500 font-mono mt-1">
                        <span>{item.duration}</span>
                        <span>•</span>
                        <span>{item.location}</span>
                      </div>
                    </div>
                    
                    <button 
                      className="p-1 rounded-md text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50 transition-colors self-start mt-1"
                      aria-label="Expand details"
                    >
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-zinc-800/60 text-xs leading-relaxed text-zinc-400 space-y-3">
                          <p>{item.description}</p>
                          <ul className="list-disc pl-4 space-y-1.5 text-zinc-300">
                            {item.highlights.map((highlight, idx) => (
                              <li key={idx}>{highlight}</li>
                            ))}
                          </ul>
                          
                          {item.certificateUrl && (
                            <div className="pt-2">
                              <a
                                href={item.certificateUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()} // Prevent card collapse
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-700 bg-zinc-900/40 hover:bg-zinc-800/50 text-zinc-300 text-[11px] font-mono hover:text-accent-cyan hover:border-accent-cyan/35 transition-all"
                              >
                                <LinkIcon size={12} />
                                View Credential
                              </a>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Spacer on the opposite side to balance the grid layout on desktop */}
              <div className="hidden md:block w-1/2" />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
