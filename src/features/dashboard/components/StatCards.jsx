// src/features/dashboard/components/StatCards.jsx
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import StatCardData from "@features/dashboard/data/StatCardData";
import { CountUpOnScroll } from "@shared/components/Dashboard/CountUpOnScroll";
import Card from "@shared/components/Dashboard/Card";

const CARD_STAGGER = 0.16;
const CARD_SETTLE_TIME = 0.45;
const cardsGridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { when: "beforeChildren", staggerChildren: CARD_STAGGER },
  },
};
const cardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 300, damping: 26 },
  },
};

const parseStatValue = (rawValue) => {
  const str = String(rawValue ?? "").trim();
  const match = str.match(/^([^0-9.-]*)(-?[\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const numeric = Number(numStr.replace(/,/g, ""));
  if (!Number.isFinite(numeric)) return null;
  const decimalPart = numStr.split(".")[1];
  const decimals = decimalPart ? decimalPart.length : 0;
  return { prefix, numeric, decimals, suffix };
};

const StatCards = ({ cardData, role = "student", onComplete }) => {
  const navigate = useNavigate();
  const normalizedRole =
    typeof role === "object" ? role?.role : role || "student";
  const allRoleData = StatCardData();
  const baseCards =
    cardData || allRoleData[normalizedRole] || allRoleData.student;

  useEffect(() => {
    if (!onComplete) return;
    const totalTime = Math.round(
      (CARD_SETTLE_TIME + baseCards.length * CARD_STAGGER + 0.4) * 1000,
    );
    const timer = setTimeout(() => onComplete(), totalTime);
    return () => clearTimeout(timer);
  }, [normalizedRole, baseCards.length, onComplete]);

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
      variants={cardsGridVariants}
      initial="hidden"
      animate="visible"
      className={`grid ${gridColsClass} gap-2.5 sm:gap-4 w-full`}
    >
      {baseCards.map((stat, index) => {
        const IconComponent = stat.icon;
        const TrendIcon = stat.trend?.positive ? ArrowUpRight : ArrowDownRight;
        const parsedValue = parseStatValue(stat.value);
        const countUpDelayMs = Math.round(
          (CARD_SETTLE_TIME + index * CARD_STAGGER) * 1000,
        );

        return (
          <motion.div
            key={stat.id}
            variants={cardVariants}
            whileHover={{
              y: -4,
              transition: { type: "spring", stiffness: 420, damping: 24 },
            }}
            whileTap={{ scale: 0.985 }}
            className="group min-w-0 cursor-default"
          >
            <Card className="relative h-full justify-between gap-2 sm:gap-3">
              <div className="relative flex flex-col gap-1.5 sm:gap-3">
                <div className="flex items-center justify-between gap-2">
                  <motion.div
                    whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
                    transition={{ duration: 0.45 }}
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 transition-shadow duration-200 ${stat.accent?.iconShadow || ""} ${stat.accent?.iconBg || ""} ${stat.accent?.iconColor || ""}`}
                  >
                    {IconComponent && (
                      <IconComponent
                        className="w-4 h-4 sm:w-5 sm:h-5"
                        strokeWidth={2.1}
                      />
                    )}
                  </motion.div>
                  <button
                    type="button"
                    aria-label={`View ${stat.title} details`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCardAction(stat);
                    }}
                    className={`flex items-center justify-center overflow-hidden text-gray-400 cursor-pointer dark:hover:text-gray-200 dark:hover:bg-slate-700 hover:bg-gray-100 p-1.5 sm:p-2.5 rounded-full transition-all duration-200 absolute right-0 top-0 -translate-y-1/4 translate-x-1/4 opacity-80 group-hover:opacity-100 group-hover:scale-110 ${stat.accent?.iconShadow || ""}`}
                  >
                    <ArrowUpRight
                      className="w-4 h-4 sm:w-6 sm:h-6"
                      strokeWidth={1.75}
                    />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-medium text-secondary-text line-clamp-2 pr-4">
                  {stat.title}
                </p>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                  <p className="text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight text-primary-text tabular-nums leading-tight">
                    {parsedValue ? (
                      <CountUpOnScroll
                        target={parsedValue.numeric}
                        decimals={parsedValue.decimals}
                        prefix={parsedValue.prefix}
                        suffix={parsedValue.suffix}
                        delay={countUpDelayMs}
                        duration={1800}
                        resetKey={`${normalizedRole}-${stat.id}-${stat.value}`}
                      />
                    ) : (
                      stat.value
                    )}
                  </p>
                  {stat.trend && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: CARD_SETTLE_TIME + index * CARD_STAGGER + 0.2,
                      }}
                      className={`inline-flex items-center gap-0.5 text-xs font-semibold shrink-0 ${stat.accent?.trendColor || ""}`}
                    >
                      <motion.span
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
                        <TrendIcon size={12} strokeWidth={2.5} />
                      </motion.span>
                      <span>{stat.trend.value}</span>
                    </motion.div>
                  )}
                </div>
              </div>
              {(stat.subtext || stat.comparison) && (
                <div>
                  <p className="text-caption sm:text-xs text-muted-text leading-snug line-clamp-2">
                    {stat.subtext || stat.comparison}
                  </p>
                </div>
              )}
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
};
export default StatCards;
