import { motion } from "framer-motion";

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

const Header = ({ user, role }) => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col font-semibold"
    >
      <div className="text-dash-eyebrow tracking-wide font-dash-mono">
        <div className="flex flex-col h-full rounded-2xl">
          <div className="text-welcome md:text-welcome-md text-dash-welcome flex flex-col">
            <motion.span
              variants={itemVariants}
              className="text-role text-xs tracking-wide font-poppins uppercase"
            >
              {role} Workspace
            </motion.span>

            <div className="flex flex-wrap items-baseline">
              <motion.span variants={itemVariants}>
                Welcome Back,
              </motion.span>
              <motion.span
                variants={itemVariants}
                className="text-dash-name md:text-welcome-md uppercase"
              >
                {user?.name || "User"}
              </motion.span>
            </div>
          </div>

          {user?.subText && (
            <motion.p
              variants={itemVariants}
              className="text-subText font-poppins text-xs font-medium "
            >
              {user.subText}
            </motion.p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Header;