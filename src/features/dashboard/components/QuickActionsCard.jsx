import { motion } from "framer-motion";
import { FileText, Mail, Megaphone, Send } from "lucide-react";

const QuickActionsCard = ({
  onSendAnnouncement,
  onCreateTemplate,
  onCreateCampaign,
  onOpenMessages,
}) => {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut", delay: 0.06 }}
      className="card w-full h-full flex flex-col justify-between"
    >
      <div>
        <h3 className="text-lg font-bold tracking-tight text-primary-text">
          Quick actions
        </h3>
        <p className="text-xs mt-1 text-secondary-text">
          Connect with your students
        </p>

        <div className="mt-5 flex flex-col gap-3 w-full">
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onSendAnnouncement}
            className="quick-action-secondary w-full min-w-0"
          >
            <Megaphone size={15} className="shrink-0" />
            <span className="min-w-0">Send announcement</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onCreateTemplate}
            className="quick-action-secondary w-full min-w-0"
          >
            <FileText size={15} className="shrink-0" />
            <span className="min-w-0">Create template</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onCreateCampaign}
            className="quick-action-secondary w-full min-w-0"
          >
            <Send size={15} className="shrink-0" />
            <span className="min-w-0">Create campaign</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenMessages}
            className="quick-action-secondary w-full min-w-0"
          >
            <Mail size={15} className="shrink-0" />
            <span className="min-w-0">Open messages</span>
          </motion.button>
        </div>
      </div>
    </motion.aside>
  );
};

export default QuickActionsCard;