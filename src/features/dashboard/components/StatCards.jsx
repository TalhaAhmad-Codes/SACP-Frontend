import { motion } from "framer-motion";
import {  ArrowDownRight,  ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import StatCardData from "@features/dashboard/data/StatCardData";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 340,
      damping: 26,
    },
  },
};

const StatCards = ({ cardData, role = "student" }) => {
  const navigate = useNavigate();

  const normalizedRole =
    typeof role === "object" ? role?.role : role || "student";
  const allRoleData = StatCardData();
  const baseCards =
    cardData || allRoleData[normalizedRole] || allRoleData.student;

  const gridColsClass =
    baseCards.length === 3
      ? "grid-cols-2 md:grid-cols-3"
      : "grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  const handleCardAction = (stat) => {
    const destination = `/${normalizedRole}/${stat.subpath || "academic"}`;
    navigate(destination, {
      state: {
        fromStatId: stat.id,
        fromStatTitle: stat.title,
        role: normalizedRole,
      },
    });
  };

  return (
    <motion.div
      key={normalizedRole}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`grid ${gridColsClass} gap-4`}
    >
      {baseCards.map((stat) => {
        const IconComponent = stat.icon;
        const TrendIcon = stat.trend?.positive ? ArrowUpRight : ArrowDownRight;

        return (
          <motion.div
            key={stat.id}
            variants={cardVariants}
            whileHover={{
              y: -4,
              transition: { type: "spring", stiffness: 420, damping: 24 },
            }}
            whileTap={{ scale: 0.985 }}
            className="group card relative flex flex-col justify-between cursor-default"
          >
            <div className="relative ">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <motion.div
                    whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
                    transition={{ duration: 0.45 }}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-shadow duration-200 ${stat.accent?.iconShadow || ""} ${stat.accent?.iconBg || ""} ${stat.accent?.iconColor || ""}`}
                  >
                    {IconComponent && (
                      <IconComponent size={20} strokeWidth={2.1} />
                    )}
                  </motion.div>

                  <button
                    type="button"
                    aria-label={`View ${stat.title} details`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCardAction(stat);
                    }}
                    className={`flex items-center justify-center overflow-hidden text-gray-400 cursor-pointer dark:hover:text-gray-200 dark:hover:bg-slate-700 hover:bg-gray-100 p-2.5 rounded-full transition-all duration-200 absolute right-0 top-0 -translate-y-1/3 translate-x-1/3 opacity-80 group-hover:opacity-100 group-hover:scale-110 ${stat.accent?.iconShadow || ""}`}
                  >
                    <ArrowUpRight size={24} strokeWidth={1.75} />
                  </button>
                </div>

                <p className="text-sm font-medium text-secondary-text">
                  {stat.title}
                </p>
                <div className="flex justify-start items-center gap-3">
                  <motion.p
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.12 }}
                    className="text-2xl sm:text-3xl font-bold tracking-tight text-primary-text"
                  >
                    {stat.value}
                  </motion.p>
                  {stat.trend && (
                    <div
                      className={`flex items-start gap-1  text-xs font-semibold ${stat.accent?.trendColor || ""}`}
                    >
                      <motion.span
                        className=""
                        animate={{
                          y: stat.trend.positive ? [0, -2, 0] : [0, 2, 0],
                        }}
                        transition={{
                          repeat: Infinity,
                          repeatDelay: 2.8,
                          duration: 0.9,
                          ease: "easeInOut",
                        }}
                      >
                        <TrendIcon size={14} strokeWidth={2.5} />
                      </motion.span>
                      <span>{stat.trend.value}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
<div>
              {(stat.subtext || stat.comparison) && (
                <p className="text-small text-muted-text">
                  {stat.subtext || stat.comparison}
                </p>
              )}
              </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default StatCards;
