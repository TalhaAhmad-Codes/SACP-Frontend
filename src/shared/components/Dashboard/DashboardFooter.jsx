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
    <footer
      style={{
        backgroundColor: "var(--color-dashboard-footer-bg)",
        borderColor: "var(--color-dashboard-footer-border)",
        boxShadow: "var(--shadow-dashboard-footer)",
      }}
      className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 py-3 shrink-0 w-full border-t"
    >
      <div className="flex items-center gap-3">
        <span
          style={{
            color: "var(--color-dashboard-footer-title)",
            fontSize: "var(--text-dashboard-footer-title)",
          }}
          className="font-bold"
        >
          {title}
        </span>
        <span
          style={{
            color: "var(--color-dashboard-footer-version)",
            fontSize: "var(--text-dashboard-footer-meta)",
          }}
        >
          {version}
        </span>
      </div>

      <div
        style={{
          color: "var(--color-dashboard-footer-link)",
          fontSize: "var(--text-dashboard-footer-meta)",
        }}
        className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 gap-y-1.5"
      >
        {links.map((link) => (
          <a
            key={link}
            href="#"
            style={{
              "--link-color": "var(--color-dashboard-footer-link)",
              "--link-hover-color": "var(--color-dashboard-footer-link-hover)",
              "--link-hover-bg": "var(--color-dashboard-footer-hover-bg)",
              "--link-hover-border": "var(--color-dashboard-footer-hover-border)",
              color: "var(--link-color)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--link-hover-color)";
              e.currentTarget.style.backgroundColor = "var(--link-hover-bg)";
              e.currentTarget.style.borderColor = "var(--link-hover-border)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--link-color)";
              e.currentTarget.style.backgroundColor = "";
              e.currentTarget.style.borderColor = "";
            }}
            className="transition-colors rounded px-1 py-0.5 border border-transparent"
          >
            {link}
          </a>
        ))}
        <span
          style={{ color: "var(--color-dashboard-footer-sla)" }}
          className="flex items-center gap-1.5 font-medium"
        >
          <span
            style={{
              backgroundColor: "var(--color-dashboard-footer-sla-dot)",
              color: "var(--color-dashboard-footer-icon)",
            }}
            className="w-2 h-2 rounded-full shrink-0"
          />
          {sla}
        </span>
      </div>
    </footer>
  );
}