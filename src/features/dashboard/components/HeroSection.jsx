import { motion, MotionConfig } from "framer-motion";
import EngagementGraph from "./EngagementGraph";
import MessageActivityGraph from "./MessageActivityGraph";
import QuickActionsCard from "./QuickActionsCard";
import StatCards from "./StatCards";

const HeroSection = ({ cardData, role, theme = "light" }) => {
  const showEngagementGraph = role === "admin" || role === "faculty";
  const showMessageActivityGraph = role === "admin" || role === "faculty";
  const showQuickActions = role === "admin" || role === "faculty";

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col h-full w-full font-semibold gap-4">
        <StatCards cardData={cardData} role={role} />

        {showEngagementGraph && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut", delay: 0.34 }}
            className="grid grid-cols-1 min-responsive:grid-cols-12 gap-4 items-start w-full"
          >
            <div
              className={
                showQuickActions
                  ? "w-full min-w-0 col-span-1 min-responsive:col-span-8"
                  : "w-full min-w-0 col-span-1 min-responsive:col-span-12"
              }
            >
              <EngagementGraph role={role} theme={theme} />
            </div>

            {showQuickActions && (
              <div className="w-full min-w-0 col-span-1 min-responsive:col-span-4">
                <QuickActionsCard role={role} />
              </div>
            )}
          </motion.div>
        )}

        {showMessageActivityGraph && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut", delay: 0.5 }}
            className="w-full min-w-0"
          >
            <MessageActivityGraph role={role} theme={theme} />
          </motion.div>
        )}
      </div>
    </MotionConfig>
  );
};

export default HeroSection;