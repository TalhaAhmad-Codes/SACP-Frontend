import { motion } from "framer-motion";

const InputField = ({
  label,
  id,
  name,
  type,
  placeholder,
  register,
  text,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeIn" }}
      className="flex flex-col w-full gap-3 px-1"
    >
      <div className="flex gap-1 items-center">
        <label htmlFor={id} className="text-sm font-semibold text-auth-field-label">
          {label}
        </label>
        {text && <span className="text-sm text-auth-subtle-text">{text}</span>}
      </div>

      <motion.input
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
        {...register(name, { required: true })}
        className="w-full text-sm px-4 py-3 rounded-lg border border-auth-field-border hover:border-auth-field-border-focus focus:border-2 focus:border-auth-field-border-focus bg-auth-field-bg focus:bg-auth-field-bg-focus text-auth-text-strong shadow-xs hover:shadow-md focus:shadow-md focus:outline-none resize-none transition-all duration-200"
      />
    </motion.div>
  );
};

export default InputField;