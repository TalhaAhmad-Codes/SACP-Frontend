import Card from "@/shared/components/Dashboard/Card";
export default function StudentMessages({ data }) {
  return (
    <Card title="Student messages" subtitle="All prioritized queries from your students" footer="View all messages →">
      <div className="space-y-4">
        {data.map((m) => (
          <div key={m.name} className="flex justify-between items-start">
            <div className="flex gap-2">
              <span className="w-2 h-2 rounded-full bg-red-400 mt-1.5"></span>
              <div><p className="text-sm font-medium">{m.name}</p><p className="text-xs text-gray-400">{m.msg}</p></div>
            </div>
            <span className={`text-[11px] ${m.tagColor}`}>{m.tag}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}