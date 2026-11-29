import { ArrowDownRight, ArrowUpRight } from "lucide-react";
// import { roleStatsConfig } from "../config/roleStatsConfig";
import StatCardData from "@features/dashboard/data/StatCardData";

const StatCards = ({  cardData }) => {
  
  const baseCards = cardData || StatCardData.student;

  // Optional: merge live API values by matching `id`, e.g. statsOverride={{ "message-count": { value: "63,100" } }}
  

  const gridColsClass =
    baseCards.length === 3
      ? "grid-cols-1 md:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  return (
    <div className={`grid ${gridColsClass} gap-4`}>
      {baseCards.map((stat) => {
        const IconComponent = stat.icon;
        const TrendIcon = stat.trend?.positive ? ArrowUpRight : ArrowDownRight;

        return (
          <div
            key={stat.id}
            className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-linear-to-br from-white via-white to-slate-50/90 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950/90 p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-3"
          >
            {/* Top Icon Badge */}
            <div>
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${stat.accent.iconBg} ${stat.accent.iconColor}`}
              >
                <IconComponent size={20} strokeWidth={2.1} />
              </div>

              {/* Title & Primary Metric */}
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {stat.title}
              </p>
              <p className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {stat.value}
              </p>
            </div>

            {/* Trend + Subtext / Comparison */}
            <div className="pt-1 flex flex-col gap-0.5">
              {stat.trend && (
                <div
                  className={`inline-flex items-center gap-1 text-xs font-semibold ${stat.accent.trendColor}`}
                >
                  <TrendIcon size={14} strokeWidth={2.5} />
                  <span>{stat.trend.value}</span>
                </div>
              )}

              {(stat.subtext || stat.comparison) && (
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  {stat.subtext || stat.comparison}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatCards;