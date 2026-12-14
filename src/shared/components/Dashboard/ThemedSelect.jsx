// src/shared/components/Dashboard/ThemedSelect.jsx
import { useMemo } from "react";
import Select from "react-select";
import { Lock } from "lucide-react";

const getSelectStyles = () => ({
  control: (base, state) => ({
    ...base,
    minHeight: "var(--select-control-min-height)",
    fontSize: "var(--text-themed-select-control)",
    backgroundColor: state.isDisabled ? "var(--color-themed-select-bg-disabled)" : "var(--color-themed-select-bg)",
    borderColor: state.isFocused ? "var(--color-themed-select-border-focus)" : "var(--color-themed-select-border)",
    borderRadius: "var(--select-control-radius)",
    boxShadow: "none",
    cursor: state.isDisabled ? "not-allowed" : "pointer",
    "&:hover": { borderColor: "var(--color-border-strong)" },
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "var(--select-value-padding)",
  }),
  singleValue: (base, state) => ({ ...base, color: state.isDisabled ? "var(--color-text-muted)" : "var(--color-themed-select-value)", fontSize: "var(--text-themed-select-control)", fontWeight: 600 }),
  input: (base) => ({ ...base, color: "var(--color-text-primary)", fontSize: "var(--text-themed-select-control)", margin: 0, padding: 0 }),
  placeholder: (base) => ({ ...base, color: "var(--color-text-muted)", fontSize: "var(--text-themed-select-control)" }),
  menu: (base) => ({ ...base, backgroundColor: "var(--color-themed-select-menu-bg)", border: "1px solid var(--color-themed-select-menu-border)", borderRadius: "var(--select-menu-radius)", boxShadow: "var(--shadow-themed-select-menu)", overflow: "hidden", zIndex: 40 }),
  menuList: (base) => ({
    ...base,
    padding: "var(--select-menu-list-padding)",
  }),
  option: (base, state) => ({
    ...base,
    fontSize: "var(--text-size-themed-select-option)",
    borderRadius: "var(--select-option-radius)",
    cursor: "pointer",
    backgroundColor: state.isSelected ? "var(--color-themed-select-option-selected-bg)" : state.isFocused ? "var(--color-themed-select-option-hover-bg)" : "transparent",
    color: state.isSelected
      ? "var(--color-text-inverse)"
      : "var(--color-themed-select-option)",
  }),
  dropdownIndicator: (base) => ({
    ...base,
    color: "var(--color-themed-select-indicator)",
    paddingRight: "var(--select-indicator-padding-right)",
  }),
  indicatorSeparator: () => ({ display: "none" }),
});

const ThemedSelect = ({ label, isDisabled = false, showLockWhenDisabled = false, options = [], value = null, onChange, placeholder }) => {
  const styles = useMemo(() => getSelectStyles(), []);
  return (
    <div>
      {label && (
        <label style={{ color: "var(--color-themed-select-label)", fontSize: "var(--text-size-themed-select-label)" }} className="flex items-center justify-between font-medium mb-1.5">
          <span>{label}</span>
          {isDisabled && showLockWhenDisabled && <Lock size={11} style={{ color: "var(--color-text-muted)" }} />}
        </label>
      )}
      <Select styles={styles} isDisabled={isDisabled} options={options} value={value} onChange={onChange} placeholder={placeholder} />
    </div>
  );
};

export default ThemedSelect;