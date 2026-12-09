"use client";

import { motion } from "framer-motion";

type MotionIconLinkProps = Omit<
  React.ComponentProps<"a">,
  "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"
>;

const spring = { stiffness: 400, damping: 24 };

export default function MotionIconLink({ className, ...props }: MotionIconLinkProps) {
  return (
    <motion.a
      whileHover={{ scale: 1.12, y: -1 }}
      whileFocus={{ scale: 1.12, y: -1 }}
      transition={{ type: "spring", ...spring }}
      className={`focus-visible:ring-accent-bright/60 rounded focus-visible:ring-2 focus-visible:outline-none ${className ?? ""}`}
      {...props}
    />
  );
}
