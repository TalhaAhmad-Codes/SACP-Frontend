// src/shared/components/Dashboard/DashboardFooter.jsx
const DEFAULT_DATA = {
  title: "SACP Portal",
  version: "v1.0.0",
  links: ["Privacy", "Terms", "Support"],
  sla: "99.9% Uptime",
};

export default function DashboardFooter({ data = DEFAULT_DATA }) {
  const { title, version, links, sla } = { ...DEFAULT_DATA, ...data };

  return (
    <footer className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 py-3 shrink-0 w-full border-t border-dashboard-footer-border bg-dashboard-footer-bg">
      <div className="flex items-center gap-3">
        <span className="font-bold text-dashboard-footer-title text-size-dashboard-footer-title">
          {title}
        </span>
        <span className="text-dashboard-footer-version text-dashboard-footer-meta">{version}</span>
      </div>

      <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 gap-y-1.5 text-dashboard-footer-meta text-dashboard-footer-link">
        {links.map((link) => (
          <a key={link} href="#" className="transition-colors rounded px-1 py-0.5 border border-transparent hover:text-dashboard-footer-link-hover">
            {link}
          </a>
        ))}
        <span className="flex items-center gap-1.5 font-medium text-dashboard-footer-sla">
          <span className="w-2 h-2 rounded-full shrink-0 bg-dashboard-footer-sla-dot" />
          {sla}
        </span>
      </div>
    </footer>
  );
}