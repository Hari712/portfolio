"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  Cpu,
  Terminal,
  Database,
  Zap,
  WifiOff,
  Activity,
  Truck,
  Briefcase,
  CreditCard,
  Building2,
  ShieldCheck,
  HeartPulse,
  Sparkles,
  Bot
} from "lucide-react";
import Image from "next/image";

// Framer Motion Variants
const containerVariant: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariant: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const EXPERTISE = [
  { name: "Flutter", icon: <Code2 className="w-3 h-3" />, color: "bg-[#42A5F5]/10 text-[#42A5F5] border-[#42A5F5]/30" },
  { name: "React Native", icon: <Cpu className="w-3 h-3" />, color: "bg-[#61DAFB]/10 text-[#61DAFB] border-[#61DAFB]/30" },
  { name: "Python", icon: <Terminal className="w-3 h-3" />, color: "bg-[#FFD43B]/10 text-[#FFD43B] border-[#FFD43B]/30" },
  { name: "FastAPI", icon: <Zap className="w-3 h-3" />, color: "bg-[#009688]/10 text-[#009688] border-[#009688]/30" },
  { name: "AI", icon: <Sparkles className="w-3 h-3" />, color: "bg-[#A855F7]/10 text-[#A855F7] border-[#A855F7]/30" },
  { name: "LangChain", icon: <Database className="w-3 h-3" />, color: "bg-white/10 text-white border-white/30" },
  { name: "IoT", icon: <Activity className="w-3 h-3" />, color: "bg-blue-400/10 text-blue-400 border-blue-400/30" },
  { name: "Offline First", icon: <WifiOff className="w-3 h-3" />, color: "bg-green-400/10 text-green-400 border-green-400/30" },
];

const PRINCIPLES = [
  "Clean Architecture", "MVVM", "BLoC", "Repository Pattern", "Dependency Injection", "System Design"
];

const AI_TAGS = [
  "OpenAI", "LangChain", "Prompt Engineering", "RAG", "Vector Database", "AI Agents", "Natural Language SQL", "FastAPI"
];

const INDUSTRIES = [
  { name: "Healthcare", icon: <HeartPulse className="w-3 h-3" /> },
  { name: "Fleet", icon: <Truck className="w-3 h-3" /> },
  { name: "IoT", icon: <Activity className="w-3 h-3" /> },
  { name: "FinTech", icon: <CreditCard className="w-3 h-3" /> },
  { name: "Enterprise", icon: <Building2 className="w-3 h-3" /> },
  { name: "Road Safety", icon: <ShieldCheck className="w-3 h-3" /> },
  { name: "Payments", icon: <Briefcase className="w-3 h-3" /> },
];

const PROJECTS = [
  {
    title: "Healthcare Monitoring Platform",
    tags: ["React Native", "HealthKit", "Google Fit", "Stripe"],
    desc: "Built a cross-platform health ecosystem integrating wearable devices and secure subscriptions."
  },
  {
    title: "AI-Powered Fleet Management",
    tags: ["Flutter", "Python", "IoT", "Maps"],
    desc: "Architected real-time tracking systems handling thousands of concurrent IoT data streams."
  },
  {
    title: "FinTech Enterprise App",
    tags: ["React Native", "Offline-First", "Encryption"],
    desc: "Developed a bank-grade mobile platform with deep offline sync capabilities."
  }
];

export function MobileProfile() {
  const [currentProject, setCurrentProject] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const exactScroll = useRef(0);

  // Carousel timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentProject((prev) => (prev + 1) % PROJECTS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Smooth auto-scroll
  useEffect(() => {
    let animationFrameId: number;
    let scrollDirection = 1;
    const scrollSpeed = 0.5;

    const autoScroll = () => {
      if (!isHovered && scrollRef.current) {
        const el = scrollRef.current;

        // Sync ref with actual scroll position (e.g. if user scrolled manually)
        if (Math.abs(exactScroll.current - el.scrollTop) > 2) {
          exactScroll.current = el.scrollTop;
        }

        // Reverse direction at edges
        if (el.scrollTop >= el.scrollHeight - el.clientHeight - 2) {
          scrollDirection = -1;
        } else if (el.scrollTop <= 0) {
          scrollDirection = 1;
        }

        exactScroll.current += scrollSpeed * scrollDirection;
        el.scrollTop = exactScroll.current;
      }
      animationFrameId = requestAnimationFrame(autoScroll);
    };

    animationFrameId = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered]);

  return (
    <div
      ref={scrollRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full h-full overflow-y-auto no-scrollbar bg-white dark:bg-[#050505] relative isolate transition-colors duration-500"
    >

      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-900/10 dark:from-blue-500/5 via-purple-900/10 dark:via-purple-500/5 to-transparent pointer-events-none -z-10 transition-colors duration-500" />

      <div className="flex flex-col gap-5 p-4 pt-12">
        {/* HEADER */}
        <motion.div
          variants={itemVariant} initial="hidden" animate="show"
          className="flex justify-between items-start mt-2"
        >
          <div className="flex flex-col gap-1">
            <h1 className="text-xl font-bold text-black dark:text-white tracking-tight uppercase transition-colors">Harshit Darji</h1>
            <p className="text-[11px] font-medium text-blue-600 dark:text-blue-400 transition-colors">Senior Mobile Engineer</p>
            <p className="text-[9px] text-black/50 dark:text-white/50 font-mono mt-1 transition-colors">Flutter • React Native • AI</p>
          </div>

          {/* Avatar */}
          <div className="relative w-10 h-10 rounded-full p-[2px] overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 animate-[spin_4s_linear_infinite]" />
            <div className="relative w-full h-full bg-white dark:bg-black rounded-full overflow-hidden flex items-center justify-center border border-white dark:border-black z-10 transition-colors">
              <span className="text-xs font-bold text-black dark:text-white bg-clip-text text-transparent bg-gradient-to-br from-black to-black/50 dark:from-white dark:to-white/50 transition-colors">HD</span>
            </div>
          </div>
        </motion.div>

        {/* STATS ROW */}
        <motion.div variants={itemVariant} initial="hidden" animate="show" className="grid grid-cols-4 gap-2">
          {[
            { label: "Years Exp", val: "5+" },
            { label: "Prod Apps", val: "10+" },
            { label: "Industries", val: "7+" },
            { label: "Tech Stack", val: "20+" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center justify-center p-2 rounded-xl bg-black/5 dark:bg-white/[0.03] border border-black/10 dark:border-white/5 backdrop-blur-md transition-colors">
              <span className="text-sm font-bold text-black dark:text-white transition-colors">{stat.val}</span>
              <span className="text-[7px] uppercase tracking-wider text-black/50 dark:text-white/40 mt-0.5 text-center transition-colors">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* CORE EXPERTISE */}
        <motion.div variants={itemVariant} initial="hidden" animate="show" className="rounded-2xl bg-black/5 dark:bg-white/[0.02] border border-black/10 dark:border-white/5 p-3.5 backdrop-blur-md transition-colors">
          <h2 className="text-[10px] uppercase tracking-widest text-black/50 dark:text-white/40 font-bold mb-3 transition-colors">Core Expertise</h2>
          <div className="flex flex-wrap gap-2">
            {EXPERTISE.map((exp, i) => (
              <motion.div
                whileHover={{ scale: 1.05 }}
                key={i}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[9px] font-medium transition-colors ${exp.color}`}
              >
                {exp.icon} {exp.name}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ENGINEERING PRINCIPLES */}
        <motion.div variants={itemVariant} initial="hidden" animate="show" className="rounded-2xl bg-black/5 dark:bg-white/[0.02] border border-black/10 dark:border-white/5 p-3.5 backdrop-blur-md transition-colors">
          <h2 className="text-[10px] uppercase tracking-widest text-black/50 dark:text-white/40 font-bold mb-3 transition-colors">Engineering Principles</h2>
          <motion.div variants={containerVariant} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-2 gap-y-2 gap-x-2">
            {PRINCIPLES.map((principle, i) => (
              <motion.div variants={itemVariant} key={i} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-green-600 dark:text-green-400/80 transition-colors" />
                <span className="text-[9px] text-black/80 dark:text-white/80 transition-colors">{principle}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* AI ENGINEERING (PURPLE THEME) */}
        <motion.div
          variants={itemVariant} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="rounded-2xl bg-gradient-to-br from-purple-100 dark:from-purple-900/40 to-white dark:to-black border border-purple-200 dark:border-purple-500/30 p-4 relative overflow-hidden group transition-colors"
        >
          {/* Animated Particles/Glow */}
          <div className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity">
            <div className="absolute top-2 left-2 w-1 h-1 bg-purple-400 rounded-full animate-ping" />
            <div className="absolute bottom-4 right-4 w-1 h-1 bg-purple-300 rounded-full animate-ping" style={{ animationDelay: "1s" }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <Bot className="w-4 h-4 text-purple-600 dark:text-purple-400 transition-colors" />
              <h2 className="text-sm font-bold text-black dark:text-white transition-colors">AI Engineering</h2>
            </div>
            <p className="text-[9px] text-purple-900/60 dark:text-purple-200/60 mb-3 transition-colors">Building intelligent applications using LLMs</p>

            <div className="flex flex-wrap gap-1.5">
              {AI_TAGS.map((tag, i) => (
                <span key={i} className="px-2 py-1 bg-purple-500/10 border border-purple-500/20 rounded text-[8px] text-purple-900 dark:text-purple-100 font-mono transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* INDUSTRIES */}
        <motion.div variants={itemVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <h2 className="text-[10px] uppercase tracking-widest text-black/50 dark:text-white/40 font-bold mb-2 ml-1 transition-colors">Industries</h2>
          <div className="flex overflow-hidden relative w-full h-8">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="flex gap-2 w-max items-center"
            >
              {/* Double the array for seamless marquee */}
              {[...INDUSTRIES, ...INDUSTRIES].map((ind, i) => (
                <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/5 dark:bg-white/[0.03] border border-black/10 dark:border-white/5 text-[9px] text-black/80 dark:text-white/80 whitespace-nowrap transition-colors">
                  {ind.icon} {ind.name}
                </div>
              ))}
            </motion.div>
            {/* Gradient Masks */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white dark:from-[#050505] to-transparent pointer-events-none transition-colors" />
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white dark:from-[#050505] to-transparent pointer-events-none transition-colors" />
          </div>
        </motion.div>

        {/* FEATURED PROJECT */}
        <motion.div variants={itemVariant} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-2xl bg-black/5 dark:bg-white/[0.02] border border-black/10 dark:border-white/5 p-4 backdrop-blur-md transition-colors">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-[10px] uppercase tracking-widest text-black/50 dark:text-white/40 font-bold transition-colors">Featured Work</h2>
            <div className="flex gap-1">
              {PROJECTS.map((_, i) => (
                <div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${i === currentProject ? "bg-blue-600 dark:bg-blue-400" : "bg-black/20 dark:bg-white/20"}`} />
              ))}
            </div>
          </div>

          <div className="relative h-[80px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex flex-col"
              >
                <h3 className="text-sm font-bold text-black dark:text-white mb-1.5 truncate transition-colors">{PROJECTS[currentProject].title}</h3>
                <div className="flex flex-wrap gap-1 mb-2">
                  {PROJECTS[currentProject].tags.map((tag, i) => (
                    <span key={i} className="px-1.5 py-0.5 bg-blue-500/10 text-blue-700 dark:text-blue-300 rounded-[4px] text-[7px] font-mono transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-[9px] text-black/50 dark:text-white/50 leading-relaxed line-clamp-2 transition-colors">
                  {PROJECTS[currentProject].desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* AVAILABILITY */}
        <motion.div variants={itemVariant} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-2xl bg-black/5 dark:bg-white/[0.02] border border-black/10 dark:border-white/5 p-4 flex flex-col gap-3 transition-colors">
          <div className="flex items-center gap-2">
            <div className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 dark:bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-600 dark:bg-green-500"></span>
            </div>
            <span className="text-[11px] font-bold text-black dark:text-white transition-colors">Currently Available</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {["Freelance", "Consulting", "Full-Time", "Startup Collaboration"].map((status, i) => (
              <div key={i} className="px-2 py-1 rounded text-[8px] font-medium bg-black/5 dark:bg-white/5 text-black/70 dark:text-white/70 border border-black/10 dark:border-white/10 transition-colors">
                {status}
              </div>
            ))}
          </div>
        </motion.div>

        {/* FOOTER */}
        <motion.div variants={itemVariant} initial="hidden" whileInView="show" viewport={{ once: true }} className="pt-2 pb-6 text-center">
          <p className="text-[8px] text-black/40 dark:text-white/30 uppercase tracking-widest font-medium transition-colors">Designed & Engineered by</p>
          <p className="text-[10px] text-black/60 dark:text-white/50 font-bold mt-0.5 tracking-wider transition-colors">HARSHIT DARJI</p>
        </motion.div>

      </div>
    </div>
  );
}
