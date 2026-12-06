
import Card from "@/shared/components/Dashboard/Card";
export default function TodayCommunication({ data }) {
  return (
    <Card title="Today's communication" subtitle="Tuesday, December 1">
      <div className="space-y-4">
        {data.map((t) => (
          <div key={t.title} className="flex gap-3">
            <span className="text-xs text-gray-400 w-16 shrink-0">{t.time}</span>
            <div>
              <p className="text-sm font-medium text-gray-800">{t.icon} {t.title}</p>
              <p className="text-xs text-gray-400">{t.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}