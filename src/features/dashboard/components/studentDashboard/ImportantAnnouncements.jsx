import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Bell, ChevronDown, ChevronUp, X } from "lucide-react";
import Card from "@shared/components/Dashboard/Card";
import {
  sortAnnouncementsByPriorityAndNew,
  useAnnouncement,
} from "../../store/StudentDashboard";

const INITIAL_VISIBLE_COUNT = 3;

const PRIORITY_STYLES = {
  "High priority": {
    card: "border-l-4 border-l-rose-500 bg-rose-50/75 hover:bg-rose-50 dark:border-l-rose-400 dark:bg-rose-950/30 dark:hover:bg-rose-950/45",
    badge:
      "bg-rose-100/90 text-rose-600 dark:bg-rose-900/50 dark:text-rose-300",
  },
  Important: {
    card: "border-l-4 border-l-amber-500 bg-amber-50/75 hover:bg-amber-50 dark:border-l-amber-400 dark:bg-amber-950/30 dark:hover:bg-amber-950/45",
    badge:
      "bg-amber-100/90 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
  },
  Reminder: {
    card: "border-l-4 border-l-blue-600 bg-blue-50/75 hover:bg-blue-50 dark:border-l-blue-400 dark:bg-blue-950/30 dark:hover:bg-blue-950/45",
    badge:
      "bg-blue-100/90 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
  },
};

const FALLBACK_STYLE = {
  card: "border-l-4 border-l-slate-400 bg-slate-50/80 hover:bg-slate-50 dark:border-l-slate-500 dark:bg-slate-800/40",
  badge: "bg-slate-200/80 text-slate-700 dark:bg-slate-700 dark:text-slate-200",
};

const AnnouncementRow = ({
  announcement,
  isExpanded,
  onToggleExpand,
  onDismiss,
}) => {
  const style = PRIORITY_STYLES[announcement.priority] ?? FALLBACK_STYLE;

  const handleToggle = () => {
    onToggleExpand(announcement);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.005 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      className={`group rounded-xl px-4 py-3.5 transition-colors ${style.card}`}
    >
      <div className="relative flex items-start justify-between gap-3">
        <div
          onClick={handleToggle}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleToggle();
            }
          }}
          className="min-w-0 flex-1 cursor-pointer focus:outline-none"
        >
          <div className="flex min-w-0 flex-wrap items-center gap-2 truncate">
            {announcement.isNew && (
              <span className="inline-block h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" />
            )}
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              {announcement.subject}
            </h3>
          </div>

          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {announcement.source}
          </p>

          <p className="mt-1.5 text-[11px] text-slate-400 dark:text-slate-500">
            {announcement.createdAt}
          </p>

          {isExpanded && (
            <p className="mt-2.5 border-t border-black/5 pt-2.5 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:text-slate-200">
              {announcement.body}
            </p>
          )}
        </div>

        <div className="flex flex-col-reverse items-end gap-1">
          <div className="flex justify-end">
            <span
              className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${style.badge}`}
            >
              {announcement.priority}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleToggle}
              aria-label={
                isExpanded ? "Collapse announcement" : "Expand announcement"
              }
              className="cursor-pointer rounded-md p-1 text-slate-400 transition-colors hover:bg-black/5 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-slate-200"
            >
              {isExpanded ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onDismiss(announcement.id)}
              aria-label="Dismiss announcement"
              className="cursor-pointer rounded-md p-1 text-slate-400 opacity-70 transition-all hover:bg-black/5 hover:text-slate-700 hover:opacity-100 dark:hover:bg-white/10 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ImportantAnnouncements = () => {
  const announcements = useAnnouncement((state) => state.announcements);
  const priorityFilter = useAnnouncement((state) => state.priorityFilter);
  const markAnnouncementSeen = useAnnouncement(
    (state) => state.markAnnouncementSeen,
  );
  const markAllAnnouncementsSeen = useAnnouncement(
    (state) => state.markAllAnnouncementsSeen,
  );
  const dismissAnnouncement = useAnnouncement(
    (state) => state.dismissAnnouncement,
  );

  const [expandedId, setExpandedId] = useState(null);
  const [pendingSeenId, setPendingSeenId] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const handleToggleExpand = (announcement) => {
    const isCurrentlyExpanded = expandedId === announcement.id;

    if (isCurrentlyExpanded) {
      // Closing the card: mark it seen now so it re-orders after closing
      if (pendingSeenId === announcement.id && announcement.isNew) {
        markAnnouncementSeen(announcement.id);
        setPendingSeenId(null);
      }
      setExpandedId(null);
      return;
    }

    // If another card was open and pending seen, mark it seen as we switch
    if (pendingSeenId && pendingSeenId !== announcement.id) {
      markAnnouncementSeen(pendingSeenId);
      setPendingSeenId(null);
    }

    // Opening a new card: defer markAnnouncementSeen until it closes
    if (announcement.isNew) {
      setPendingSeenId(announcement.id);
    }
    setExpandedId(announcement.id);
  };

  const handleDismiss = (id) => {
    if (expandedId === id) setExpandedId(null);
    if (pendingSeenId === id) setPendingSeenId(null);
    dismissAnnouncement(id);
  };

  const handleMarkAllSeen = () => {
    setPendingSeenId(null);
    markAllAnnouncementsSeen();
  };

  const newCount = useMemo(
    () => announcements.filter((a) => a.isNew).length,
    [announcements],
  );

  const filteredAnnouncements = useMemo(() => {
    const base =
      priorityFilter === "All"
        ? announcements
        : announcements.filter((a) => a.priority === priorityFilter);

    return sortAnnouncementsByPriorityAndNew(base);
  }, [announcements, priorityFilter]);

  const totalCount = filteredAnnouncements.length;

  const visibleAnnouncements = useMemo(() => {
    if (showAll) return filteredAnnouncements;
    return filteredAnnouncements.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filteredAnnouncements, showAll]);

  const showingCount = visibleAnnouncements.length;
  const hasMore = totalCount > INITIAL_VISIBLE_COUNT;

  const newBadgeAction =
    newCount > 0 ? (
      <button
        type="button"
        onClick={handleMarkAllSeen}
        title="Click to mark all as seen"
        className="cursor-pointer rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
      >
        {newCount} new
      </button>
    ) : null;

  const cardFooter =
    totalCount > 0 ? (
      <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
        <span className="font-medium text-slate-500 dark:text-slate-400">
          Showing {showingCount} of {totalCount}
        </span>

        {hasMore && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="cursor-pointer font-semibold text-blue-600 transition-colors hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
          >
            {showAll ? "Show less" : "Show all"}
          </button>
        )}
      </div>
    ) : null;

  return (
    <Card
      title="Important announcements"
      subtitle="Prioritized updates addressed to you"
      icon={Bell}
      iconColor="rose"
      headerAction={newBadgeAction}
      footer={cardFooter}
    >
      <div className="flex flex-col gap-3">
        {visibleAnnouncements.length > 0 ? (
          visibleAnnouncements.map((item) => (
            <AnnouncementRow
              key={item.id}
              announcement={item}
              isExpanded={expandedId === item.id}
              onToggleExpand={handleToggleExpand}
              onDismiss={handleDismiss}
            />
          ))
        ) : (
          <p className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
            No announcements to show.
          </p>
        )}
      </div>
    </Card>
  );
};

export default ImportantAnnouncements;
