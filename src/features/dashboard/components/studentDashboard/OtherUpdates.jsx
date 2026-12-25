import { FileText, Mail } from "lucide-react";
import Card from "@shared/components/Dashboard/Card";
import { useStudentDashboardSections } from "../../store/StudentDashboardSections";

const OtherUpdates = () => {
  const otherUpdates = useStudentDashboardSections(
    (state) => state.otherUpdates,
  );

  return (
    <Card
      title="Other updates"
      subtitle="From your campus"
      footer={
        <button
          type="button"
          className="inline-flex w-full items-center gap-2 border-t border-slate-200 pt-4 text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 dark:border-slate-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          <FileText aria-hidden="true" size={16} />
          Files &amp; documents
        </button>
      }
      className="h-full min-h-96"
    >
      <ul className="flex-1 space-y-6">
        {otherUpdates.map((update) => (
          <li key={update.id} className="flex items-start gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
              <Mail aria-hidden="true" size={16} />
            </span>
            <div className="min-w-0 pt-0.5">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {update.title}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {update.detail}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default OtherUpdates;