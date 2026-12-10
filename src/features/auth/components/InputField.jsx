// src/features/auth/components/InputField.jsx
import { motion } from "framer-motion";

const InputField = ({ label, id, name, type, placeholder, register, text }) => {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeIn" }} className="flex flex-col w-full gap-3 px-1">
      <div className="flex gap-1 items-center">
        <label htmlFor={id} className="text-sm font-semibold text-auth-field-label">{label}</label>
        {text && <span className="text-sm text-auth-subtle-text">{text}</span>}
      </div>
      <motion.input
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
        {...register(name, { required: true })}
        className="auth-field-input"
      />
    </motion.div>
  );
};

export default InputField;