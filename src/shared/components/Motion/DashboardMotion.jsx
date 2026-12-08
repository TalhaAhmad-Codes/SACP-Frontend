// src/shared/components/Motion/DashboardMotion.jsx
import { motion, MotionConfig } from "framer-motion";

const parentVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const childVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export function MotionParent({ children, className = "", onAnimationComplete }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        variants={parentVariants}
        initial="hidden"
        animate="show"
        onAnimationComplete={onAnimationComplete}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export function MotionCard({ children, className = "" }) {
  return (
    <motion.div variants={childVariants} className={className}>
      {children}
    </motion.div>
  );
}

export function MotionHeader({ children, className = "" }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: -10 },
        show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

