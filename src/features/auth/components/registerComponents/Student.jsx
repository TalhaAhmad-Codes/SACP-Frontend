import { useState } from "react";
import InputField from "../InputField";
import { motion } from "framer-motion";
import { Controller } from "react-hook-form";
import PasswordInput from "../PasswordInput";
import ThemedSelect from "@shared/components/Dashboard/ThemedSelect";

const DEGREE_OPTIONS = [
  { value: "BA", label: "Bachelor of Arts" },
  { value: "Engineering", label: "Engineering" },
  { value: "Marketing", label: "Marketing" },
];

const Student = ({ register, control, setValue, watch }) => {
  const [fallbackDegree, setFallbackDegree] = useState("");

  return (
    <div className="flex flex-col gap-5">
      <InputField
        label="Username"
        placeholder="Name RollNo"
        name="username"
        id="studentUsername"
        type="text"
        register={register}
      />

      <div className="flex flex-col gap-5 w-full md:flex-row">
        <motion.div
          className="w-full flex flex-col gap-3 px-1"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeIn" }}
        >
          {control ? (
            <Controller
              name="degree"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <ThemedSelect
                  label="Degree/Certificate"
                  options={DEGREE_OPTIONS}
                  value={
                    DEGREE_OPTIONS.find((opt) => opt.value === field.value) ||
                    null
                  }
                  onChange={(selected) =>
                    field.onChange(selected ? selected.value : "")
                  }
                  placeholder="Select Degree/Certificate"
                />
              )}
            />
          ) : (
            <ThemedSelect
              label="Degree/Certificate"
              options={DEGREE_OPTIONS}
              value={
                DEGREE_OPTIONS.find(
                  (opt) => opt.value === (watch ? watch("degree") : fallbackDegree)
                ) || null
              }
              onChange={(selected) => {
                const val = selected ? selected.value : "";
                setFallbackDegree(val);
                setValue?.("degree", val, { shouldValidate: true });
              }}
              placeholder="Select Degree/Certificate"
            />
          )}
        </motion.div>

        <InputField
          label="Registration Number"
          placeholder="e.g. INS-DEPX-RN-YYYY"
          name="registrationNumber"
          id="registrationNumber"
          type="text"
          register={register}
        />
      </div>

      <InputField
        label="Institution Email"
        placeholder="student@university.edu"
        name="studentEmail"
        id="studentEmail"
        type="email"
        register={register}
      />

      <div className="flex flex-col gap-5 w-full md:flex-row">
        <PasswordInput
          label="Password"
          id="studentPassword"
          name="password"
          register={register}
        />
        <PasswordInput
          label="Confirm Password"
          id="studentConfirmPassword"
          name="confirmPassword"
          register={register}
        />
      </div>
    </div>
  );
};

export default Student;