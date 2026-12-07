const DEFAULT_FOOTER_DATA = {
  title: "SACP Portal",
  version: "v1.0.0",
  links: ["Privacy", "Terms", "Support"],
  sla: "99.9% Uptime",
};

export default function Footer({ data = DEFAULT_FOOTER_DATA }) {
  const {
    title = DEFAULT_FOOTER_DATA.title,
    version = DEFAULT_FOOTER_DATA.version,
    links = DEFAULT_FOOTER_DATA.links,
    sla = DEFAULT_FOOTER_DATA.sla,
  } = data || {};

  return (
    <footer className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 py-3 shrink-0 w-full bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 text-xs sm:text-sm">
      <div className="flex items-center gap-3">
        <span className="font-bold text-gray-900 dark:text-gray-100">{title}</span>
        <span className="text-gray-400 dark:text-gray-400">{version}</span>
      </div>

      <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 gap-y-1.5 text-gray-500 dark:text-gray-400">
        {links.map((link) => (
          <a key={link} href="#" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
            {link}
          </a>
        ))}
        <span className="flex items-center gap-1.5 text-gray-700 dark:text-gray-200 font-medium">
          <span className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
          {sla}
        </span>
      </div>
    </footer>
  );
}