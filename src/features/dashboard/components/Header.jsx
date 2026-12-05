import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Calendar, Download, Mail, Megaphone, Plus } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.04,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 26,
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
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 font-semibold w-full"
    >
      <div className="text-dash-eyebrow tracking-wide font-dash-mono">
        <div className="flex flex-col h-full rounded-2xl">
          <div className="text-welcome text-dash-welcome flex flex-col">
            <motion.span
              variants={itemVariants}
              className="text-role text-role-sm  tracking-wide font-poppins uppercase"
            >
              {role} Workspace
            </motion.span>

            <div className="flex flex-wrap text-welcome    md:text-welcome-md lg:text-welcome-lg items-baseline gap-x-2">
              <motion.span variants={itemVariants}>
                Welcome back,
              </motion.span>
              <motion.span
                variants={itemVariants}
                className="text-dash-name"
              >
                {user?.name || "User"}
              </motion.span>
            </div>
          </div>

          {user?.subText && (
            <motion.p
              variants={itemVariants}
              className="text-subText font-poppins text-xs font-medium"
            >
              {user.subText}
            </motion.p>
          )}
        </div>
      </div>

      {isFaculty && (
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center gap-2.5 font-poppins shrink-0"
        >
          <div className="header-date-pill">
            <Calendar size={14} />
            <span>Dec 1, 2026</span>
          </div>

          <motion.button
            type="button"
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
          variants={itemVariants}
          className="flex flex-wrap items-center gap-2.5 font-poppins shrink-0"
        >
          <div className="header-date-pill">
            <Calendar size={14} />
            <span>Dec 1, 2026</span>
          </div>

          <motion.button
            type="button"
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
          variants={itemVariants}
          className="flex flex-col items-start md:items-end gap-2 font-poppins shrink-0"
        >
          <span className="text-xs font-medium text-secondary-text">
            Tuesday, 1 December 2026
          </span>

          <div className="flex flex-wrap items-center gap-2.5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => (onExportReport ? onExportReport() : navigate("/reports/export"))}
              className="header-btn-outline"
            >
              <Download size={15} />
              <span>Export report</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/campaigns/new")}
              className="header-btn-primary"
            >
              <Plus size={15} />
              <span>Create campaign</span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Header;