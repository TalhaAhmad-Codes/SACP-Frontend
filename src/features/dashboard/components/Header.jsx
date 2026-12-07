import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Calendar, Download, Mail, Megaphone, Plus } from "lucide-react";

const headerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.35,
      staggerChildren: 0.16,
      delayChildren: 0.05,
    },
  },
};

const headerElementVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Header = ({ user, role, onExportReport }) => {
  const navigate = useNavigate();
  const isFaculty = role === "faculty";
  const isAdmin = role === "admin";
  const isStudent = role === "student";

  return (
    <motion.div
      variants={headerContainerVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 1 }}
      className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 font-semibold w-full"
    >
      <div className="text-dash-eyebrow tracking-wide font-dash-mono">
        <div className="flex flex-col h-full rounded-2xl">
          <div className="text-welcome text-dash-welcome flex flex-col">
            <motion.span
              variants={headerElementVariants}
              className="text-role text-role-sm tracking-wide font-poppins uppercase"
            >
              {role} Workspace
            </motion.span>

            <div className="flex flex-wrap text-welcome md:text-welcome-md lg:text-welcome-lg items-baseline gap-x-2">
              <motion.span variants={headerElementVariants}>
                Welcome back,
              </motion.span>
              <motion.span
                variants={headerElementVariants}
                className="text-dash-name"
              >
                {user?.name || "User"}
              </motion.span>
            </div>
          </div>

          {user?.subText && (
            <motion.p
              variants={headerElementVariants}
              className="text-subText font-poppins text-xs font-medium"
            >
              {user.subText}
            </motion.p>
          )}
        </div>
      </div>

      {isFaculty && (
        <motion.div
          variants={headerElementVariants}
          className="flex flex-wrap items-center gap-2.5 font-poppins shrink-0"
        >
          <motion.div
            variants={headerElementVariants}
            className="header-date-pill"
          >
            <Calendar size={14} />
            <span>Dec 1, 2026</span>
          </motion.div>

          <motion.button
            type="button"
            variants={headerElementVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/announcements/new")}
            className="header-btn-primary"
          >
            <Megaphone size={15} />
            <span>Send announcement</span>
          </motion.button>
        </motion.div>
      )}

      {isStudent && (
        <motion.div
          variants={headerElementVariants}
          className="flex flex-wrap items-center gap-2.5 font-poppins shrink-0"
        >
          <motion.div
            variants={headerElementVariants}
            className="header-date-pill"
          >
            <Calendar size={14} />
            <span>Dec 1, 2026</span>
          </motion.div>

          <motion.button
            type="button"
            variants={headerElementVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/messages")}
            className="header-btn-primary"
          >
            <Mail size={15} />
            <span>Open messages</span>
          </motion.button>
        </motion.div>
      )}

      {isAdmin && (
        <motion.div
          variants={headerElementVariants}
          className="flex flex-col items-start md:items-end gap-2 font-poppins shrink-0"
        >
          <motion.span
            variants={headerElementVariants}
            className="text-xs font-medium text-secondary-text"
          >
            Tuesday, 1 December 2026
          </motion.span>

          <motion.div
            variants={headerElementVariants}
            className="flex flex-wrap items-center gap-2.5"
          >
            <motion.button
              type="button"
              variants={headerElementVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                onExportReport ? onExportReport() : navigate("/reports/export")
              }
              className="header-btn-outline"
            >
              <Download size={15} />
              <span>Export report</span>
            </motion.button>

            <motion.button
              type="button"
              variants={headerElementVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/campaigns/new")}
              className="header-btn-primary"
            >
              <Plus size={15} />
              <span>Create campaign</span>
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Header;