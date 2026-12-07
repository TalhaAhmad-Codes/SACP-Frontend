import { useState } from "react";
import InputField from "../InputField";
import { motion } from "framer-motion";
import { Controller } from "react-hook-form";
import PasswordInput from "../PasswordInput";
import ThemedSelect from "@shared/components/Dashboard/ThemedSelect";

const DEPARTMENT_OPTIONS = [
  { value: "engineering", label: "Engineering" },
  { value: "chemistry", label: "Chemistry" },
];

const Faculty = ({ register, control, setValue, watch }) => {
  const [fallbackDept, setFallbackDept] = useState("");

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-5 w-full md:flex-row">
        <InputField
          label="Username"
          placeholder="e.g. faculty_name"
          name="username"
          id="facultyUsername"
          type="text"
          register={register}
        />
        <InputField
          label="Email Address"
          placeholder="academic@university.edu"
          name="facultyEmail"
          id="facultyEmail"
          type="email"
          register={register}
        />
      </div>

      <div className="flex flex-col gap-5 w-full md:flex-row">
        <motion.div
          className="w-full flex flex-col gap-3 px-1"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeIn" }}
        >
          {control ? (
            <Controller
              name="department"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <ThemedSelect
                  label="Department"
                  options={DEPARTMENT_OPTIONS}
                  value={
                    DEPARTMENT_OPTIONS.find((opt) => opt.value === field.value) ||
                    null
                  }
                  onChange={(selected) =>
                    field.onChange(selected ? selected.value : "")
                  }
                  placeholder="Select Department"
                />
              )}
            />
          ) : (
            <ThemedSelect
              label="Department"
              options={DEPARTMENT_OPTIONS}
              value={
                DEPARTMENT_OPTIONS.find(
                  (opt) => opt.value === (watch ? watch("department") : fallbackDept)
                ) || null
              }
              onChange={(selected) => {
                const val = selected ? selected.value : "";
                setFallbackDept(val);
                setValue?.("department", val, { shouldValidate: true });
              }}
              placeholder="Select Department"
            />
          )}
        </motion.div>

        <InputField
          label="Role Title"
          placeholder="e.g. Professor"
          name="roleTitle"
          id="roleTitle"
          type="text"
          text="(Optional)"
          register={register}
        />
      </div>

      <InputField
        label="Access Code"
        placeholder="DEPX-N-YYYY"
        name="accessCode"
        id="accessCode"
        type="text"
        text="(Given by Admin)"
        register={register}
      />

      <div className="flex flex-col gap-5 w-full md:flex-row">
        <PasswordInput
          label="Password"
          id="facultyPassword"
          name="password"
          register={register}
        />
        <PasswordInput
          label="Confirm Password"
          id="facultyConfirmPassword"
          name="confirmPassword"
          register={register}
        />
      </div>
    </div>
  );
};

export default Faculty;