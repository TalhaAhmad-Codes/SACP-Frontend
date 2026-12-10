// src/shared/components/Dashboard/Card.jsx
export default function Card({
  title, // string
  subtitle, // string ya JSX — dono chalega
  children,
  footer, // string ya JSX — dono chalega
  icon: Icon,
  iconColor = "blue", // blue | green | amber | rose | violet
  badge, // string — "Live" / "AI insights"
  headerAction, // JSX — Right side ka button, jaise Reset filters
  className = "",
  onClick,
}) {
  const styles = {
    blue: {
      icon: "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
      badge: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-200",
    },
    green: {
      icon: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300",
      badge:
        "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200",
    },
    amber: {
      icon: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300",
      badge:
        "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-200",
    },
    rose: {
      icon: "bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300",
      badge: "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-200",
    },
    violet: {
      icon: "bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300",
      badge:
        "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200",
    },
  }[iconColor] || {
    icon: "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
    badge: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-200",
  };

  return (
    <div
      onClick={onClick}
      className={`flex flex-col justify-between ${className} card`}
    >
      {title && (
        <div className="flex min-w-0 justify-between items-start gap-4">
          <div className="flex min-w-0 items-start gap-3 mb-2">
            {Icon && (
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center animate-bell-wiggle rounded-xl ${styles.icon} `}
              >
                <Icon aria-hidden="true" size={20} />
              </span>
            )}
            <div className="flex flex-col min-w-0">
              <span className="truncate text-sm font-bold text-slate-900 dark:text-slate-100 sm:text-base">
                {title}
              </span>
              {subtitle &&
                (typeof subtitle === "string" ? (
                  <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                    {subtitle}
                  </span>
                ) : (
                  <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                    {subtitle}
                  </span>
                ))}
            </div>
          </div>
          {headerAction && <div className="shrink-0">{headerAction}</div>}
          {!headerAction && badge && (
            <span
              className={`hidden shrink-0 whitespace-nowrap items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold sm:flex ${styles.badge}`}
            >
              {badge}
            </span>
          )}
        </div>
      )}
      <div className={`${title ? "mt-4" : ""} flex-1 min-w-0 flex flex-col`}>
        {children}
      </div>
      {footer &&
        (typeof footer === "string" ? (
          <p className="text-xs text-main-brand hover:text-hover-state font-medium mt-4 cursor-pointer transition-colors">
            {footer}
          </p>
        ) : (
          <div className="mt-4">{footer}</div>
        ))}
    </div>
  );
}
