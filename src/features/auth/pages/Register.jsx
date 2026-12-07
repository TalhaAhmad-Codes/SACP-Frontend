import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../components/Button";
import Student from "../components/registerComponents/Student";
import Faculty from "../components/registerComponents/Faculty";
import Admin from "../components/registerComponents/Admin";

const ROLES = ["Admin", "Faculty", "Student"];

const Register = ({ onNavigate }) => {
  const [activeRole, setActiveRole] = useState("Student");

  const { register, handleSubmit, setValue } = useForm({
    defaultValues: {
      role: "Student",
    },
  });

  useEffect(() => {
    setValue("role", activeRole);
  }, [activeRole, setValue]);

  const onSubmit = (data) => {
    console.log("Registered Form Data:", data);
  };

  const renderRoleFields = () => {
    switch (activeRole) {
      case "Student":
        return (
          <motion.div
            key="student"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            <Student register={register} />
          </motion.div>
        );
      case "Faculty":
        return (
          <motion.div
            key="faculty"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            <Faculty register={register} />
          </motion.div>
        );
      case "Admin":
        return (
          <motion.div
            key="admin"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            <Admin register={register} />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-transparent md:bg-auth-glass-card sm:backdrop-blur-lg sm:border sm:border-auth-card-border space-y-6 w-full max-w-lg sm:py-10 sm:px-8 rounded-2xl sm:shadow-xl hover:sm:shadow-2xl transition-all duration-200">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-2 text-auth-heading">
          Create an Account
        </h1>
        <p className="text-auth-muted-text mb-6">
          Join the Smart Academic Communication Platform workspace.
        </p>
      </div>

      <form
        className="box-border flex flex-col gap-1 w-full space-y-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="relative grid grid-cols-3 place-items-center bg-auth-role-box-bg border p-1 border-auth-role-box-border rounded-md mb-1">
          {ROLES.map((role) => (
            <button
              key={role}
              type="button"
              className={`relative z-10 w-full rounded-sm transition-all duration-200 text-sm font-medium text-center p-2 cursor-pointer hover:shadow-xs ${
                activeRole === role
                  ? "text-auth-tab-active-text font-semibold"
                  : "text-auth-subtle-text hover:text-auth-text-strong"
              }`}
              onClick={() => setActiveRole(role)}
            >
              {activeRole === role && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-auth-tab-active-bg border border-auth-role-box-border shadow-md rounded-sm -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {role}
            </button>
          ))}
        </div>

        <div className="overflow-hidden py-2">
          <AnimatePresence mode="wait">{renderRoleFields()}</AnimatePresence>
        </div>

        <Button label={`Create ${activeRole} Account`} />
      </form>

      <p className="text-center mt-10 text-sm text-auth-muted-text">
        Already have an account?
        <button
          type="button"
          onClick={onNavigate}
          className="text-sm font-semibold cursor-pointer hover:underline hover:text-auth-link-hover transition-colors duration-200 ml-2 bg-transparent border-none p-0"
        >
          Login here
        </button>
      </p>
    </div>
  );
};

export default Register;