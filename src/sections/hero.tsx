"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { ArrowRight, Download, Briefcase, Cpu, Code2, Layers, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { AnimatedText } from "@/components/animations/animated-text";
import { MobileProfile } from "@/components/ui/mobile-profile";

const AppleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.04C12 2.04 10.59 3.2 9.4 3.49C8.21 3.78 6.74 3.32 6.74 3.32C6.74 3.32 5.56 5.46 5.43 7.82C5.3 10.18 6.74 12.83 8.35 14.13C9.96 15.43 11.55 15.11 11.55 15.11C11.55 15.11 13.14 15.68 14.7 14.53C16.26 13.38 17.5 11.5 17.5 11.5C17.5 11.5 15.8 10.82 15.7 9.12C15.6 7.42 16.92 6.45 16.92 6.45C16.92 6.45 15.93 4.98 14.15 4.75C12.37 4.52 11.2 5.37 11.2 5.37C11.2 5.37 11.83 3.6 12 2.04Z" />
  </svg>
);

const AndroidIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.523 15.3414C17.523 15.3414 16.6579 16.3533 15.228 16.3533C13.7981 16.3533 11.966 15.2974 11.966 15.2974C11.966 15.2974 10.1339 16.3533 8.704 16.3533C7.2741 16.3533 6.409 15.3414 6.409 15.3414L3.6 9.5H20.332L17.523 15.3414Z" opacity="0.3"/>
    <path d="M17.6 9.48003L19.4 6.36003C19.5 6.18003 19.4 5.95003 19.3 5.86003C19.1 5.77003 18.9 5.81003 18.8 5.95003L16.9 9.15003C15.5 8.52003 13.8 8.16003 12 8.16003C10.2 8.16003 8.5 8.53003 7.1 9.15003L5.2 5.95003C5.1 5.80003 4.9 5.76003 4.7 5.86003C4.6 5.95003 4.5 6.18003 4.6 6.36003L6.4 9.48003C3.5 11.08 1.5 14.15 1.5 17.75H22.5C22.5 14.15 20.5 11.08 17.6 9.48003ZM8.2 14.75C7.6 14.75 7.1 14.25 7.1 13.65C7.1 13.05 7.6 12.55 8.2 12.55C8.8 12.55 9.3 13.05 9.3 13.65C9.3 14.25 8.8 14.75 8.2 14.75ZM15.8 14.75C15.2 14.75 14.7 14.25 14.7 13.65C14.7 13.05 15.2 12.55 15.8 12.55C16.4 12.55 16.9 13.05 16.9 13.65C16.9 14.25 16.4 14.75 15.8 14.75Z" />
  </svg>
);

const TECH_PILLS = [
  "Flutter", "React Native", "Swift", "Kotlin", "FastAPI", "OpenAI"
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-10 overflow-hidden">
      {/* Brand Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[150px] mix-blend-screen pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />

      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side Content (7 columns) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl mb-8 shadow-[0_0_30px_rgba(255,255,255,0.05)]"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>
            <span className="text-sm font-medium text-white/90 tracking-widest uppercase">Harshit Darji • Mobile Architect</span>
          </motion.div>

          <AnimatedText 
            text="Engineering the Future of Mobile & AI." 
            el="h1" 
            className="text-[60px] md:text-[84px] lg:text-[96px] font-extrabold tracking-[-0.04em] leading-[0.9] text-transparent bg-clip-text bg-gradient-to-b from-white via-white/90 to-white/40 mb-8"
          />

          <div className="flex flex-col gap-6 mb-12 border-l border-white/10 pl-6">
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl md:text-2xl text-blue-400 font-medium tracking-tight"
            >
              Dual Mastery in Flutter & React Native
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg text-white/60 max-w-xl leading-relaxed font-light"
            >
              I architect cross-platform mobile experiences that feel native. With absolute parity and deep expertise in both <strong className="text-blue-300 font-medium">Flutter</strong> and <strong className="text-cyan-300 font-medium">React Native</strong>, I choose the best weapon for the job—integrating complex AI infrastructures seamlessly.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            {TECH_PILLS.map((tech) => (
              <span key={tech} className="px-5 py-2 text-sm font-medium rounded-full bg-white/[0.03] border border-white/10 text-white/80 hover:bg-white/10 hover:border-white/20 transition-all cursor-default">
                {tech}
              </span>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-wrap items-center gap-4 md:gap-6"
          >
            <Link href="/contact">
              <MagneticButton className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                <Briefcase className="w-5 h-5" /> Hire Me (Full-time / Freelance)
              </MagneticButton>
            </Link>
            <Link href="/projects">
              <MagneticButton className="px-6 py-4 bg-white/5 border border-white/10 text-white font-medium rounded-full hover:bg-white/10 transition-colors flex items-center gap-2">
                Explore Work <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </Link>
            <a href="/resume.pdf" target="_blank" className="text-white/70 hover:text-white font-medium flex items-center gap-2 transition-colors px-4 py-4">
              <Download className="w-4 h-4" /> Resume
            </a>
          </motion.div>
        </div>

        {/* Right Side Illustration (5 columns) - Advanced Mobile Device Representation */}
        <div className="lg:col-span-5 relative h-[700px] w-full hidden lg:flex items-center justify-center perspective-[2000px]">
          
          <motion.div
            animate={{ 
              rotateY: [-5, 5, -5],
              rotateX: [5, -5, 5],
              y: [-15, 15, -15]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-[320px] h-[650px] transform-style-3d"
          >
            {/* iPhone Frame */}
            <div className="absolute inset-0 rounded-[50px] border-[1px] border-white/20 bg-black/40 backdrop-blur-3xl shadow-[0_0_50px_rgba(59,130,246,0.15)] flex flex-col overflow-hidden ring-1 ring-white/10 p-2">
              
              {/* Dynamic Island */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-full z-50 border border-white/5" />

              {/* Screen Content */}
              <div className="flex-1 w-full rounded-[40px] bg-gradient-to-b from-[#0a0a0a] to-[#111] overflow-hidden relative border border-white/5 shadow-inner">
                
                {/* Brand UI inside screen */}
                <div className="absolute top-0 w-full h-full overflow-hidden rounded-[40px]">
                  <MobileProfile />
                </div>
              </div>
            </div>

            {/* Glowing elements wrapping the phone */}
            <div className="absolute -inset-10 bg-cyan-500/10 blur-3xl -z-10 rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-[60px] -z-10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/[0.02] rounded-[70px] -z-10" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
