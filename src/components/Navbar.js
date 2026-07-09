"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Mail, FileText } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const isHome = pathname === "/";

  const navLinks = [
    { name: "Home", href: isHome ? "#home" : "/" },
    { name: "Projects", href: isHome ? "#projects" : "/#projects" },
    { name: "Skills", href: isHome ? "#skills" : "/#skills" },
    { name: "Experience", href: isHome ? "#experience" : "/#experience" },
    { name: "Contact", href: isHome ? "#contact" : "/#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-10">
          {/* Logo / Brand Name */}
          <div className="flex-shrink-0">
            <Link href="/" className="font-mono text-lg font-bold tracking-tight hover:text-accent-cyan transition-colors">
              <span className="text-accent-cyan">&lt;</span>
              Sri Krishna
              <span className="text-accent-indigo">.ai</span>
              <span className="text-accent-cyan"> /&gt;</span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
            
            {/* Action Icons */}
            <div className="flex items-center space-x-4 pl-4 border-l border-zinc-800">
              <a
                href="https://github.com/srikrishna-AI"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-400 hover:text-accent-cyan transition-colors"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href="https://linkedin.com/in/sri-krishna-garishapati"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-400 hover:text-accent-cyan transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glassmorphism-light text-xs font-mono text-zinc-300 hover:text-accent-cyan hover:border-accent-cyan/40 transition-all"
              >
                <FileText size={14} />
                Resume
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-zinc-400 hover:text-zinc-100 focus:outline-none p-1"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 glassmorphism border-b border-zinc-800/80 transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-4 invisible"
        }`}
      >
        <div className="px-4 pt-4 pb-6 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/60 transition-all"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-zinc-800 flex items-center justify-between px-3">
            <div className="flex space-x-6">
              <a
                href="https://github.com/srikrishna-AI"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-400 hover:text-accent-cyan transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/sri-krishna-garishapati"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-400 hover:text-accent-cyan transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full glassmorphism-light text-sm font-mono text-zinc-300 hover:text-accent-cyan transition-all"
            >
              <FileText size={16} />
              Resume PDF
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
