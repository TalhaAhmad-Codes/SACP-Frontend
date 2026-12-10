import {
  Activity,
  CheckCircle2,
  Clock3,
  Megaphone,
  Workflow,
} from "lucide-react";
import { motion } from "framer-motion";
import { CountUpOnScroll } from "@shared/components/Dashboard/CountUpOnScroll";
import Card from "@shared/components/Dashboard/Card";

const workflows = [
  {
    title: "Attendance shortage",
    description: "Attendance threshold alerts",
    status: "Running",
  },
  {
    title: "Exam schedule",
    description: "Exam schedule announcements",
    status: "Completed",
  },
  {
    title: "Assignment submission",
    description: "Assignment deadline reminders",
    status: "Pending",
  },
];

const workflowSummary = [
  {
    label: "Total",
    value: workflows.length,
    tone: "border-slate-200 bg-slate-50 text-slate-700 dark:border-[#2a3d59] dark:bg-[#142137] dark:text-slate-200",
  },
  {
    label: "Running",
    value: workflows.filter((workflow) => workflow.status === "Running").length,
    tone: "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-500/25 dark:bg-[#102926] dark:text-emerald-300",
  },
  {
    label: "Pending",
    value: workflows.filter((workflow) => workflow.status === "Pending").length,
    tone: "border-amber-200/80 bg-amber-50 text-amber-700 dark:border-amber-500/25 dark:bg-[#262013] dark:text-amber-300",
  },
];

const workflowStatusVisuals = {
  Running: {
    Icon: Activity,
    row: "border-emerald-200/80 bg-emerald-50/80 dark:border-emerald-500/25 dark:bg-[#102926]",
    icon: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
  },
  Completed: {
    Icon: CheckCircle2,
    row: "border-blue-200/80 bg-blue-50/80 dark:border-blue-500/25 dark:bg-[#13223b]",
    icon: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  },
  Pending: {
    Icon: Clock3,
    row: "border-amber-200/80 bg-amber-50/80 dark:border-amber-500/25 dark:bg-[#262013]",
    icon: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
  },
};

const campaigns = [
  {
    name: "Attendance warning",
    audience: "Students below 75% attendance",
    status: "Completed",
    sent: 1284,
    delivered: 1276,
    detail: "99.4%",
  },
  {
    name: "Midterm announcement",
    audience: "Computer Science · All semesters",
    status: "Scheduled",
    sent: null,
    delivered: null,
    detail: "Dec 02, 8:00 AM",
  },
  {
    name: "Assignment reminder",
    audience: "Database Systems · Semester 5",
    status: "Draft",
    sent: null,
    delivered: null,
    detail: "Not sent yet",
  },
  {
    name: "Exam reminder",
    audience: "All departments · Final year",
    status: "Scheduled",
    sent: null,
    delivered: null,
    detail: "Dec 03, 8:00 AM",
  },
  {
    name: "Semester announcement",
    audience: "All students & faculty",
    status: "Running",
    sent: 1820,
    delivered: 1802,
    detail: "99.0%",
  },
];

const statusStyles = {
  Completed:
    "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-500/25 dark:bg-[#102926] dark:text-emerald-300",
  Scheduled:
    "border-blue-200/80 bg-blue-50 text-blue-700 dark:border-blue-500/25 dark:bg-[#13223b] dark:text-blue-300",
  Draft:
    "border-slate-200 bg-slate-100 text-slate-600 dark:border-[#2a3d59] dark:bg-[#142137] dark:text-slate-300",
  Running:
    "border-amber-200/80 bg-amber-50 text-amber-700 dark:border-amber-500/25 dark:bg-[#262013] dark:text-amber-300",
  Pending:
    "border-yellow-200/80 bg-yellow-50 text-yellow-700 dark:border-yellow-500/25 dark:bg-[#262013] dark:text-yellow-300",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-md border px-2 py-1 text-[10px] font-semibold sm:text-xs ${
        statusStyles[status] ||
        "border-slate-200 bg-slate-100 text-slate-600 dark:border-[#2a3d59] dark:bg-[#142137] dark:text-slate-300"
      }`}
    >
      {status}
    </span>
  );
}

export function CampaignMonitoring() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex h-full w-full min-w-0 flex-col"
    >
      <Card
        title={
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300">
                <Megaphone aria-hidden="true" size={19} />
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold text-slate-900 dark:text-slate-100 sm:text-base">
                  Recent campaigns
                </h2>
                <p className="mt-0.5 text-xs font-normal text-slate-500 dark:text-slate-400">
                  Monitor delivery across your campus
                </p>
              </div>
            </div>
            <span className="shrink-0 pt-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
              View all →
            </span>
          </div>
        }
        footer={
          <div className="flex w-full items-center justify-between border-t border-slate-100 pt-3 text-xs font-normal text-slate-500 dark:border-slate-700/70 dark:text-slate-400">
            <span>
              Showing{" "}
              <CountUpOnScroll target={campaigns.length} duration={1200} /> of{" "}
              <CountUpOnScroll target={28} duration={1200} delay={100} /> campaigns
            </span>
            <span className="hidden sm:inline">Updated just now</span>
          </div>
        }
        className="flex h-full w-full min-w-0 flex-1 flex-col transition-all duration-300 hover:shadow-lg"
      >
        <div className="min-w-0 overflow-x-auto">
          <table className="w-full min-w-[610px] border-collapse text-left">
            <caption className="sr-only">
              Recent campaigns and their delivery status
            </caption>
            <thead className="bg-slate-50 text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:bg-[#142137] dark:text-slate-400">
              <tr>
                <th className="rounded-l-lg px-3 py-2" scope="col">
                  Campaign
                </th>
                <th className="px-3 py-2" scope="col">
                  Status
                </th>
                <th className="px-3 py-2" scope="col">
                  Sent
                </th>
                <th className="px-3 py-2" scope="col">
                  Delivered
                </th>
                <th className="rounded-r-lg px-3 py-2 text-right" scope="col">
                  &nbsp;
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/70">
              {campaigns.map((campaign, index) => (
                <motion.tr
                  key={campaign.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.06 }}
                  className="transition-colors hover:bg-slate-50/80 dark:hover:bg-[#142137]/70"
                >
                  <td className="px-3 py-2.5">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                      {campaign.name}
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                      {campaign.audience}
                    </p>
                  </td>
                  <td className="px-3 py-2.5">
                    <StatusBadge status={campaign.status} />
                  </td>
                  <td className="px-3 py-2.5 text-xs font-medium tabular-nums text-slate-700 dark:text-slate-300">
                    {campaign.sent === null ? (
                      "—"
                    ) : (
                      <CountUpOnScroll
                        target={campaign.sent}
                        duration={1400}
                        delay={index * 50}
                      />
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-xs font-medium tabular-nums text-slate-700 dark:text-slate-300">
                    {campaign.delivered === null ? (
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">
                        {campaign.detail}
                      </span>
                    ) : (
                      <>
                        <CountUpOnScroll
                          target={campaign.delivered}
                          duration={1400}
                          delay={index * 50 + 100}
                        />
                        <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                          {campaign.detail}
                        </p>
                      </>
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-right text-xs font-semibold text-blue-600 dark:text-blue-400">
                    View
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </motion.div>
  );
}

export function WorkflowHealth() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex h-full w-full min-w-0 flex-col"
    >
      <Card
        title={
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300">
                <Workflow aria-hidden="true" size={19} />
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold text-slate-900 dark:text-slate-100 sm:text-base">
                  Workflow health
                </h2>
                <p className="mt-0.5 text-xs font-normal text-slate-500 dark:text-slate-400">
                  Automation status at a glance
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
              Live
            </span>
          </div>
        }
        footer={
          <div className="flex w-full items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-700/70">
            <CheckCircle2
              aria-hidden="true"
              className="shrink-0 text-emerald-600 dark:text-emerald-400"
              size={15}
            />
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
              Automation service monitored
            </span>
          </div>
        }
        className="flex h-full w-full min-w-0 flex-1 flex-col transition-all duration-300 hover:shadow-lg"
      >
        <div className="flex h-full flex-col justify-between gap-3">
          <div className="grid grid-cols-3 gap-2">
            {workflowSummary.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: index * 0.05 }}
                className={`min-w-0 rounded-xl border px-2.5 py-2 ${metric.tone}`}
              >
                <CountUpOnScroll
                  target={metric.value}
                  duration={1200}
                  delay={100 + index * 50}
                  className="block text-lg font-bold tabular-nums"
                />
                <span className="block truncate text-[10px] font-medium">
                  {metric.label}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-1 flex-col justify-center gap-2">
            {workflows.map((workflow, index) => (
              <WorkflowRow key={workflow.title} workflow={workflow} index={index} />
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function WorkflowRow({ workflow, index }) {
  const visual = workflowStatusVisuals[workflow.status];
  const StatusIcon = visual.Icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25, delay: index * 0.06 }}
      className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 ${visual.row}`}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${visual.icon}`}>
          <StatusIcon aria-hidden="true" size={15} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
            {workflow.title}
          </p>
          <p className="mt-0.5 truncate text-[10px] text-slate-500 dark:text-slate-400">
            {workflow.description}
          </p>
        </div>
      </div>
      <span className={`shrink-0 whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-semibold ${visual.badge}`}>
        {workflow.status}
      </span>
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <div className="grid w-full grid-cols-12 items-stretch gap-4">
      <div className="col-span-12 flex min-w-0 xl:col-span-8">
        <CampaignMonitoring />
      </div>
      <div className="col-span-12 flex min-w-0 xl:col-span-4">
        <WorkflowHealth />
      </div>
    </div>
  );
}