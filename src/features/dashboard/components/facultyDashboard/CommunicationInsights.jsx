import Card from "@/shared/components/Dashboard/Card";
export default function CommunicationInsights({ data }) {
  return (
    <Card title="Communication insights" subtitle="Students who may need your attention">
      <div className="space-y-3">
        {data.map((ins) => (
          <div key={ins.title} className={`flex gap-3 p-3 rounded-xl ${ins.color}`}>
            <span>{ins.icon}</span>
            <div>
              <p className="text-sm font-semibold">{ins.title}</p>
              <p className="text-xs opacity-80">{ins.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}