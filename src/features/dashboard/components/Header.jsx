import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Calendar, Mail } from "lucide-react";
import ButtonPrimary from "@shared/components/Dashboard/ButtonPrimary";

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

const Header = ({ user, role }) => {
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
          className="hidden lg:flex items-center gap-2.5 font-poppins shrink-0"
        >
          <motion.div
            variants={headerElementVariants}
            className="header-date-pill"
          >
            <Calendar size={14} />
            <span>Dec 1, 2026</span>
          </motion.div>
        </motion.div>
      )}

      {isStudent && (
        <motion.div
          variants={headerElementVariants}
          className="flex flex-wrap items-center gap-2.5 font-poppins shrink-0"
        >
          <motion.div
            variants={headerElementVariants}
            className="hidden lg:flex header-date-pill"
          >
            <Calendar size={14} />
            <span>Dec 1, 2026</span>
          </motion.div>

          <motion.div variants={headerElementVariants}>
            <ButtonPrimary
              icon={Mail}
              onClick={() => navigate("/messages")}
            >
              <span>Open messages</span>
            </ButtonPrimary>
          </motion.div>
        </motion.div>
      )}

      {isAdmin && (
        <motion.div
          variants={headerElementVariants}
          className="hidden lg:flex flex-col items-end gap-2 font-poppins shrink-0"
        >
          <motion.span
            variants={headerElementVariants}
            className="text-xs font-medium text-secondary-text"
          >
            Tuesday, 1 December 2026
          </motion.span>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Header;