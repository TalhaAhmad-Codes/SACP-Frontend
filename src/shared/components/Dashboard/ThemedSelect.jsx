import { useMemo } from "react";
import Select from "react-select";
import { Lock } from "lucide-react";

const getSelectStyles = (isDark) => ({
  control: (base, state) => ({
    ...base,
    minHeight: "42px",
    backgroundColor: state.isDisabled
      ? isDark
        ? "rgba(15, 23, 42, 0.45)"
        : "#f1f5f9"
      : isDark
        ? "rgba(15, 23, 42, 0.85)"
        : "#ffffff",
    borderColor: state.isFocused
      ? "#2563eb"
      : state.isDisabled
        ? isDark
          ? "rgba(51, 65, 85, 0.45)"
          : "#e2e8f0"
        : isDark
          ? "rgba(51, 65, 85, 0.85)"
          : "#cbd5e1",
    borderRadius: "10px",
    boxShadow: "none",
    cursor: state.isDisabled ? "not-allowed" : "pointer",
    opacity: state.isDisabled ? 0.7 : 1,
    "&:hover": {
      borderColor: state.isDisabled
        ? isDark
          ? "rgba(51, 65, 85, 0.45)"
          : "#e2e8f0"
        : isDark
          ? "#475569"
          : "#94a3b8",
    },
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "2px 10px",
  }),
  singleValue: (base, state) => ({
    ...base,
    color: state.isDisabled ? "#94a3b8" : isDark ? "#f1f5f9" : "#0f172a",
    fontSize: "12px",
    fontWeight: 600,
  }),
  input: (base) => ({
    ...base,
    color: isDark ? "#f8fafc" : "#0f172a",
    fontSize: "12px",
    margin: 0,
    padding: 0,
  }),
  placeholder: (base) => ({
    ...base,
    color: isDark ? "#64748b" : "#94a3b8",
    fontSize: "12px",
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: isDark ? "#0f1e38" : "#ffffff",
    border: isDark ? "1px solid rgba(51, 65, 85, 0.9)" : "1px solid #e2e8f0",
    borderRadius: "10px",
    boxShadow: isDark
      ? "0 12px 28px rgba(0, 0, 0, 0.45)"
      : "0 10px 25px rgba(15, 23, 42, 0.08)",
    overflow: "hidden",
    zIndex: 40,
  }),
  menuList: (base) => ({
    ...base,
    padding: "4px",
  }),
  option: (base, state) => ({
    ...base,
    fontSize: "12px",
    borderRadius: "7px",
    cursor: "pointer",
    backgroundColor: state.isSelected
      ? "#2563eb"
      : state.isFocused
        ? isDark
          ? "rgba(37, 99, 235, 0.22)"
          : "#eff6ff"
        : "transparent",
    color: state.isSelected ? "#ffffff" : isDark ? "#e2e8f0" : "#1e293b",
  }),
  dropdownIndicator: (base, state) => ({
    ...base,
    color: state.isDisabled ? "#94a3b8" : isDark ? "#94a3b8" : "#475569",
    paddingRight: "8px",
  }),
  indicatorSeparator: () => ({ display: "none" }),
});

const ThemedSelect = ({
  label,
  isDark = false,
  isDisabled = false,
  showLockWhenDisabled = false,
  options = [],
  value = null,
  onChange,
  placeholder,
}) => {
  const styles = useMemo(() => getSelectStyles(isDark), [isDark]);

  return (
    <div>
      {label && (
        <label
          className={`flex items-center justify-between text-xs font-medium mb-1.5 ${
            isDark ? "text-slate-400" : "text-secondary-text"
          }`}
        >
          <span>{label}</span>
          {isDisabled && showLockWhenDisabled && (
            <Lock size={11} className="text-muted-text" />
          )}
        </label>
      )}
      <Select
        styles={styles}
        isDisabled={isDisabled}
        options={options}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
};

export default ThemedSelect;