import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import Card from "@shared/components/Dashboard/Card";
import { useStudentDashboardSections } from "../../store/StudentDashboardSections";

const RecentChats = ({ role = "student" }) => {
  const recentChats = useStudentDashboardSections(
    (state) => state.recentChats,
  );

  return (
    <Card
      title="Recent chats"
      subtitle="Real-time conversations"
      headerAction={
        <Link
          to={`/${role}/communication`}
          className="text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          Open chat
        </Link>
      }
    >
      <ul className="flex flex-col gap-5">
        {recentChats.map((chat) => (
          <li key={chat.id} className="flex min-w-0 items-start gap-3">
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
              <MessageCircle aria-hidden="true" size={16} />
              {chat.isOnline && (
                <span
                  aria-label="Online"
                  className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-900"
                />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                {chat.contactName}
              </h3>
              <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
                {chat.preview}
              </p>
              <p className="mt-2 text-[10px] text-slate-500 dark:text-slate-400">
                {chat.updatedAt}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default RecentChats;