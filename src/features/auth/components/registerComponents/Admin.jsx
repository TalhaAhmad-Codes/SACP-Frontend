import InputField from "../InputField";
import PasswordInput from "../PasswordInput";

const Admin = ({ register }) => {
  return (
    <div className="flex flex-col gap-5">
      <InputField
        label="Username"
        placeholder="e.g. admin_name"
        name="username"
        id="username"
        type="text"
        register={register}
      />
      <InputField
        label="Institution Name"
        placeholder="e.g. University of the Punjab"
        name="organizationName"
        id="organizationName"
        type="text"
        register={register}
      />
      <InputField
        label="Email Address"
        placeholder="admin@university.edu"
        name="adminEmail"
        id="adminEmail"
        type="email"
        register={register}
      />

      <div className="flex flex-col gap-5 w-full md:flex-row">
        <PasswordInput
          label="Password"
          id="adminPassword"
          name="password"
          register={register}
        />
        <PasswordInput
          label="Confirm Password"
          id="adminConfirmPassword"
          name="confirmPassword"
          register={register}
        />
      </div>
    </div>
  );
};

export default Admin;