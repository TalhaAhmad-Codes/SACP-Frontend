export default function Card({ title, subtitle, children, footer, className = "", onClick }) {
  return (
    <div onClick={onClick} className={` ${className} card`}>
      {title && <h3 className="font-semibold text-primary-text">{title}</h3>}
      {subtitle && <p className="text-xs text-secondary-text mt-0.5">{subtitle}</p>}
      <div className={`${title || subtitle ? "mt-4" : ""} flex-1`}>{children}</div>
      {footer && (
        <p className="text-xs text-main-brand hover:text-hover-state font-medium mt-4 cursor-pointer transition-colors">
          {footer}
        </p>
      )}
    </div>
  );
}