// src/features/auth/components/Button.jsx
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Button = ({ className = "", label }) => {
  return (
    <motion.button
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeIn" }}
      type="submit"
      className={`w-full py-2 px-4 rounded-lg text-lg font-medium text-center text-auth-inverse bg-auth-form-btn hover:bg-auth-form-btn-hover shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95 cursor-pointer flex justify-center items-center gap-1 ${className}`}
    >
      {label} <ArrowRight strokeWidth={2.5} size={20} />
    </motion.button>
  );
};

export default Button;
