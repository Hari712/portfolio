"use client";

import { motion } from "framer-motion";
import React from "react";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  el?: React.ElementType;
  once?: boolean;
}

const defaultAnimations = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] as any } },
};

export function AnimatedText({ text, className, el: Wrapper = "p", once = true }: AnimatedTextProps) {
  const words = text.split(" ");

  const Component = Wrapper as any;
  return (
    <Component className={cn("overflow-hidden flex flex-wrap gap-x-[0.25em]", className)}>
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: "-50px" }}
        variants={{
          visible: { transition: { staggerChildren: 0.05 } },
          hidden: {},
        }}
      >
        {words.map((word, wordIndex) => (
          <span className="inline-block overflow-hidden pb-4 mr-4" key={wordIndex}>
            <motion.span className="inline-block" variants={defaultAnimations}>
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Component>
  );
}
