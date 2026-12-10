// src/shared/components/Dashboard/ButtonSecondary.jsx
import { motion } from "framer-motion";

const ButtonSecondary = ({
  children,
  icon: Icon,
  onClick,
  type = "button",
  className = "",
  style = {},
  ...props
}) => {
  const { iconColor, ...buttonStyle } = style;
  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.04, y: -1 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      style={buttonStyle}
      className={`btn-secondary-themed inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-semibold transition-all duration-200 cursor-pointer outline-none ${className}`}
      {...props}
    >
      {Icon && (
        <Icon
          size={15}
          style={{ color: iconColor || "var(--color-btn-secondary-icon)" }}
        />
      )}
      {children}
    </motion.button>
  );
};

export default ButtonSecondary;
