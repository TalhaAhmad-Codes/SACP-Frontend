import { AnimatePresence, motion, MotionConfig } from "framer-motion";

/**
 * Parent wrapper for sections/views. Holds inner motion elements inside it.
 */
export function MotionParent({ children, className = "" }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

/**
 * Card / tab wrapper for headers, stat cards container, and individual cards.
 * Pass `tabKey` when wrapping tab content so it animates on tab switch.
 */
export function MotionCard({ children, className = "", tabKey, delay = 0 }) {
  if (tabKey !== undefined) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={tabKey}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className={className}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}