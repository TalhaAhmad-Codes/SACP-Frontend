import Card from "@/shared/components/Dashboard/Card";
export default function AutomationRules({ data }) {
  return (
    <Card title="Automation rules" subtitle="Personalized reminders, sent automatically" footer="Manage rules →">
      <div className="space-y-4">
        {data.map((r) => (
          <div key={r.title} className="flex justify-between items-start">
            <div><p className="text-sm font-medium text-gray-800">✓ {r.title}</p><p className="text-xs text-gray-400">{r.sub}</p></div>
            <span className="text-sidebar-caption text-gray-400">{r.status}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}