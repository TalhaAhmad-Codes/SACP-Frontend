import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FileText, Mail, Megaphone, Send } from "lucide-react";

const QuickActionsCard = ({
  onSendAnnouncement,
  onCreateTemplate,
  onCreateCampaign,
  onOpenMessages,
}) => {
  const gridRef = useRef(null);
  const [singleColumn, setSingleColumn] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const checkFit = () => {
      const buttons = el.querySelectorAll("button");
      const hasOverflow = Array.from(buttons).some((btn) => {
        const label = btn.querySelector("span");
        if (!label) return false;
        const lineHeight = parseFloat(getComputedStyle(label).lineHeight) || 20;
        const isTall = label.getBoundingClientRect().height > lineHeight * 1.25;
        const isWide = label.scrollWidth > label.clientWidth + 1;
        return isTall || isWide;
      });

      setSingleColumn(el.clientWidth < 400 || hasOverflow);
    };

    checkFit();
    const observer = new ResizeObserver(checkFit);
    observer.observe(el);
    window.addEventListener("resize", checkFit);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", checkFit);
    };
  }, []);

  return (
    <motion.aside
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut", delay: 0.06 }}
      className="card w-full self-start"
    >
      <h3 className="text-lg font-bold tracking-tight text-primary-text">
        Quick actions
      </h3>
      <p className="text-xs mt-1 text-secondary-text">
        Connect with your students
      </p>

      <div
        ref={gridRef}
        className={`mt-5 grid ${singleColumn ? "grid-cols-1" : "grid-cols-2"} gap-3`}
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={onSendAnnouncement}
          className="quick-action-secondary min-w-0"
        >
          <Megaphone size={15} className="shrink-0" />
          <span className="min-w-0">Send announcement</span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={onCreateTemplate}
          className="quick-action-secondary min-w-0"
        >
          <FileText size={15} className="shrink-0" />
          <span className="min-w-0">Create template</span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={onCreateCampaign}
          className="quick-action-secondary min-w-0"
        >
          <Send size={15} className="shrink-0" />
          <span className="min-w-0">Create campaign</span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={onOpenMessages}
          className="quick-action-secondary min-w-0"
        >
          <Mail size={15} className="shrink-0" />
          <span className="min-w-0">Open messages</span>
        </motion.button>
      </div>
    </motion.aside>
  );
};

export default QuickActionsCard;