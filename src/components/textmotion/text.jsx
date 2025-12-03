import { LayoutTextFlip } from "../ui/layout-text-flip";
import { motion } from "motion/react";

function Text() {
  return (
    <div>
      <motion.div className="relative mx-4 my-4 flex flex-col items-center justify-center gap-4 text-center sm:mx-0 sm:mb-0 sm:flex-row">
        <LayoutTextFlip
          text="Welcome to "
          words={["My Portfolio",
    "Modern Web Experiences",
    "Creative Frontend Development",
    "Mohammed Emad’s Space"]}
        />
      </motion.div>
      <p className="mt-4 text-center text-base text-white dark:text-neutral-400">
        I build modern, responsive, and visually engaging web interfaces using React, Svelte, and TailwindCSS.
      </p>
    </div>
  )
}

export default Text