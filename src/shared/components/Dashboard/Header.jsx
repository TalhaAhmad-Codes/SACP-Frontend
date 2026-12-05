import { format } from "date-fns";
import { motion } from "framer-motion";

const Header = ({ user }) => {
  const currentDate = new Date();
  const formattedDate = format(currentDate, "EEEE / MMMM d  /  yyyy");

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex flex-col font-semibold"
    >
      

      <div className="uppercase text-dash-eyebrow tracking-wide mb-5 font-dash-mono">
        <motion.span
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.08 }}
          className="md:flex text-dash-meta text-dash-date"
        >
          {formattedDate}
        </motion.span>

        <div className="flex flex-col h-full rounded-2xl">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 26,
              delay: 0.14,
            }}
            className="text-welcome md:text-welcome-md text-dash-welcome flex flex-col"
          >
            <div className="flex flex-wrap gap-3">
              <span>Welcome Back,</span>
              <motion.span
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="text-dash-name md:text-welcome-md uppercase"
              >
                {user?.name || "User"}
              </motion.span>
            </div>
            <div className="text-secondary-text text-dash-sub md:text-dash-sub-md" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Header;