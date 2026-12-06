export default function Footer({ data }) {
  return (
    <footer className="flex items-center justify-between px-6 py-3 shrink-0 w-full bg-white border-t border-gray-200 text-sm">
     
      <div className="flex items-center gap-3">
        <span className="font-bold text-gray-900">{data.title}</span>
        <span className="text-gray-400">{data.version}</span>
      </div>

      <div className="flex items-center gap-5 text-gray-500">
        {data.links.map((link) => (
          <a key={link} href="#" className="hover:text-gray-900">
            {link}
          </a>
        ))}
        <span className="flex items-center gap-1.5 text-gray-700 font-medium">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          {data.sla}
        </span>
      </div>
    </footer>
  );
}