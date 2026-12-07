export default function Card({ title, subtitle, children, footer }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col shadow-sm">
      <h3 className="font-semibold text-gray-900">{title}</h3>
      {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
      <div className="mt-4 flex-1">{children}</div>
      {footer && <p className="text-xs text-blue-600 font-medium mt-4 cursor-pointer">{footer}</p>}
    </div>
  );
}