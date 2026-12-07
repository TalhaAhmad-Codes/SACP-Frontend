import { useForm } from "react-hook-form";
import InputField from "../components/InputField";
import Button from "../components/Button";
import PasswordInput from "../components/PasswordInput";
import { motion } from "framer-motion";

const Login = ({ onNavigate }) => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log("Logged in with:", data);
  };

  return (
    <div className="bg-transparent sm:bg-auth-glass-card-sm sm:backdrop-blur-xl sm:border sm:border-auth-glass-border space-y-6 w-full max-w-lg sm:py-10 sm:px-8 rounded-2xl sm:shadow-xl hover:sm:shadow-2xl transition-all duration-200">
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeIn" }}
          className="text-3xl md:text-4xl font-bold leading-tight text-auth-heading"
        >
          Welcome
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeIn" }}
          className="text-auth-muted-text"
        >
          Login to your academic workspace
        </motion.p>
      </div>

      <form
        className="flex flex-col space-y-6 w-full"
        onSubmit={handleSubmit(onSubmit)}
      >
        <InputField
          label="Email Address"
          id="email"
          name="email"
          type="email"
          placeholder="student@university.edu"
          register={register}
        />
        <PasswordInput
          label="Password"
          id="password"
          name="password"
          register={register}
        />

        <Button label="Login" />
      </form>

      <div className="flex justify-center items-center space-x-2 mt-7 md:mt-5">
        <p className="text-center text-sm text-auth-muted-text">
          Don't have an account?
        </p>
        <button
          type="button"
          onClick={onNavigate}
          className="text-sm font-semibold cursor-pointer hover:underline hover:text-auth-link-hover transition-colors duration-200 bg-transparent border-none p-0"
        >
          Register here
        </button>
      </div>
    </div>
  );
};

export default Login;