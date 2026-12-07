import { motion } from "framer-motion";
import { Eye, EyeClosed } from "lucide-react";
import { useState } from "react";

const PasswordInput = ({ register, label, id = "password", name = "password" }) => {
  const [hide, setHide] = useState(true);

  function handleHide() {
    setHide((prev) => !prev);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeIn" }}
      className="flex flex-col w-full gap-3 px-1"
    >
      <div className="flex gap-2 items-center">
        <label htmlFor={id} className="text-sm font-semibold text-auth-field-label">
          {label}
        </label>
      </div>

      <div className="flex justify-center items-center relative w-full">
        <motion.input
          {...register(name, { required: true })}
          id={id}
          name={name}
          type={hide ? "password" : "text"}
          placeholder="************"
          className="w-full text-sm px-4 pr-10 py-3 rounded-lg border border-auth-field-border hover:border-auth-field-border-focus focus:border-2 focus:border-auth-field-border-focus bg-auth-field-bg focus:bg-auth-field-bg-focus text-auth-text-strong shadow-xs hover:shadow-md focus:shadow-md focus:outline-none resize-none transition-all duration-200"
        />
        <button
          type="button"
          className="absolute right-3 h-full flex justify-center items-center text-auth-icon-gray hover:text-auth-text-strong cursor-pointer transition-colors"
          onClick={handleHide}
          aria-label={hide ? "Show password" : "Hide password"}
        >
          {hide ? <EyeClosed size={20} /> : <Eye size={20} />}
        </button>
      </div>
    </motion.div>
  );
};

export default PasswordInput;