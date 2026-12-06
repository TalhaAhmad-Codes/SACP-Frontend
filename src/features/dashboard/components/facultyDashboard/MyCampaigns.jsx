import Card from "@/shared/components/Dashboard/Card";
export default function MyCampaigns({ data }) {
  return (
    <Card title="My campaigns" subtitle="Your recent and scheduled communication" footer="Manage campaigns →">
      <div className="space-y-4">
        {data.map((c) => (
          <div key={c.title} className="flex justify-between items-start">
            <div><p className="text-sm font-medium text-gray-800">{c.title}</p><p className="text-xs text-gray-400">{c.sub}</p></div>
            <span className={`text-sidebar-caption px-2 py-0.5 rounded-full ${c.color}`}>{c.status}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}