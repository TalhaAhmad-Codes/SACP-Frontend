export default function Card({ title, subtitle, children, footer }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 p-5 flex flex-col shadow-sm transition-all duration-300 hover:shadow-lg">
      <h3 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
      {subtitle && <p className="text-xs text-gray-400 dark:text-gray-400 mt-0.5">{subtitle}</p>}
      <div className="mt-4 flex-1">{children}</div>
      {footer && <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-4 cursor-pointer">{footer}</p>}
    </div>
  );
}