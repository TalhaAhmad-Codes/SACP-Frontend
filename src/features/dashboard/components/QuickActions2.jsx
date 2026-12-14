// src/features/dashboard/components/QuickActions2.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  FileText,
  Mail,
  Megaphone,
  Send,
  Settings2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import ButtonPrimary from "@shared/components/Dashboard/ButtonPrimary";
import ButtonSecondary from "@shared/components/Dashboard/ButtonSecondary";
import Card from "@shared/components/Dashboard/Card";

const parentVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};
const childVariants = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.18, ease: "easeIn" } },
};
const QUICK_ACTIONS_BY_ROLE = {
  admin: [
    {
      id: "announcement",
      title: "Send Announcement",
      icon: Megaphone,
      route: "/announcements/new",
    },
    {
      id: "template",
      title: "Create Template",
      icon: FileText,
      route: "/templates/new",
    },
    { id: "rule", title: "Create Rule", icon: Settings2, route: "/rules/new" },
    { id: "messages", title: "Open Messages", icon: Mail, route: "/messages" },
    {
      id: "campaign",
      title: "Create Campaign",
      icon: Send,
      route: "/campaigns/new",
    },
  ],
  faculty: [
    {
      id: "announcement",
      title: "Send Announcement",
      icon: Megaphone,
      route: "/announcements/new",
    },
    {
      id: "template",
      title: "Create Template",
      icon: FileText,
      route: "/templates/new",
    },
    {
      id: "campaign",
      title: "Create Campaign",
      icon: Send,
      route: "/campaigns/new",
    },
    { id: "messages", title: "Open Messages", icon: Mail, route: "/messages" },
  ],
};

const QuickActions2 = ({ role = "faculty", onActionTrigger }) => {
  const [selectedId, setSelectedId] = useState(null);
  const [lastTriggered, setLastTriggered] = useState(null);
  const navigate = useNavigate();
  const normalizedRole = role?.toLowerCase();
  if (normalizedRole !== "admin" && normalizedRole !== "faculty") return null;
  const actions = QUICK_ACTIONS_BY_ROLE[normalizedRole];
  const handleSelect = (action) => {
    setSelectedId(action.id);
    setLastTriggered(action);
    if (onActionTrigger) onActionTrigger(action);
    else if (action.route)
      navigate(action.route, {
        state: { action: action.id, role: normalizedRole },
      });
  };

  return (
    <div className="flex flex-col gap-2 w-full min-w-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={normalizedRole}
          variants={parentVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          className="w-full min-w-0"
        >
          <Card>
            <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto scrollbar-none">
              <span
                style={{
                  fontSize: "var(--text-size-quick-action-label)",
                  color: "var(--color-quick-action-label)",
                }}
                className="font-medium tracking-wider uppercase whitespace-nowrap shrink-0 pr-1 select-none opacity-85"
              >
                Quick Actions
              </span>
              <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
                {actions.map((item, index) => {
                  const isSelected = selectedId === item.id;
                  const isFirst = index === 0;
                  const ButtonComponent = isSelected
                    ? ButtonPrimary
                    : ButtonSecondary;
                  const stateClass = isSelected
                    ? "qa-btn-active"
                    : isFirst
                      ? "qa-btn-first"
                      : "qa-btn";
                  const iconColor = isSelected
                    ? "var(--color-quick-action-active-icon)"
                    : isFirst
                      ? "var(--color-quick-action-first-icon)"
                      : "var(--color-quick-action-icon)";
                  return (
                    <motion.div
                      key={item.id}
                      variants={childVariants}
                      className="shrink-0"
                    >
                      <ButtonComponent
                        icon={item.icon}
                        aria-pressed={isSelected}
                        onClick={() => handleSelect(item)}
                        style={{ iconColor }}
                        className={`whitespace-nowrap py-1.5 px-3 font-medium ${stateClass}`}
                      >
                        <span className="opacity-95">{item.title}</span>
                      </ButtonComponent>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>
      <AnimatePresence>
        {lastTriggered && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
          >
            <Card className="flex-row items-center justify-between gap-2 py-2.5 px-4 text-xs font-medium">
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 size={14} className="shrink-0 text-main-brand" />
                <span className="truncate">
                  Triggered <strong>{lastTriggered.title}</strong> (
                  {normalizedRole})
                </span>
              </div>
              <button
                type="button"
                aria-label="Dismiss action status"
                onClick={() => {
                  setLastTriggered(null);
                  setSelectedId(null);
                }}
                className="p-0.5 rounded hover:opacity-75 cursor-pointer shrink-0"
              >
                <X size={13} />
              </button>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default QuickActions2;
