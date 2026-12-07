import { useMemo } from "react";
import Select from "react-select";
import { Lock } from "lucide-react";

const getSelectStyles = () => ({
  control: (base, state) => ({
    ...base,
    minHeight: "42px",
    fontSize: "var(--text-themed-select-control)",
    backgroundColor: state.isDisabled
      ? "var(--color-themed-select-bg-disabled)"
      : "var(--color-themed-select-bg)",
    borderColor: state.isFocused
      ? "var(--color-themed-select-border-focus)"
      : state.isDisabled
        ? "var(--color-themed-select-border-disabled)"
        : "var(--color-themed-select-border)",
    borderRadius: "10px",
    boxShadow: "var(--shadow-themed-select-control)",
    cursor: state.isDisabled ? "not-allowed" : "pointer",
    opacity: state.isDisabled ? 0.7 : 1,
    "&:hover": {
      borderColor: state.isDisabled
        ? "var(--color-themed-select-hover-border-disabled)"
        : "var(--color-themed-select-hover-border)",
    },
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "2px 10px",
  }),
  singleValue: (base, state) => ({
    ...base,
    color: state.isDisabled
      ? "var(--color-themed-select-value-disabled)"
      : "var(--color-themed-select-value)",
    fontSize: "var(--text-themed-select-control)",
    fontWeight: 600,
  }),
  input: (base) => ({
    ...base,
    color: "var(--color-themed-select-input)",
    fontSize: "var(--text-themed-select-control)",
    margin: 0,
    padding: 0,
  }),
  placeholder: (base) => ({
    ...base,
    color: "var(--color-themed-select-placeholder)",
    fontSize: "var(--text-themed-select-control)",
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: "var(--color-themed-select-menu-bg)",
    border: "1px solid var(--color-themed-select-menu-border)",
    borderRadius: "10px",
    boxShadow: "var(--shadow-themed-select-menu)",
    overflow: "hidden",
    zIndex: 40,
  }),
  menuList: (base) => ({
    ...base,
    padding: "4px",
  }),
  option: (base, state) => ({
    ...base,
    fontSize: "var(--text-themed-select-option)",
    borderRadius: "7px",
    cursor: "pointer",
    backgroundColor: state.isSelected
      ? "var(--color-themed-select-option-selected-bg)"
      : state.isFocused
        ? "var(--color-themed-select-option-hover-bg)"
        : "transparent",
    color: state.isSelected
      ? "var(--color-themed-select-option-selected)"
      : state.isFocused
        ? "var(--color-themed-select-option-hover-text)"
        : "var(--color-themed-select-option)",
  }),
  dropdownIndicator: (base, state) => ({
    ...base,
    color: state.isDisabled
      ? "var(--color-themed-select-indicator-disabled)"
      : "var(--color-themed-select-indicator)",
    paddingRight: "8px",
  }),
  indicatorSeparator: () => ({ display: "none" }),
});

const ThemedSelect = ({
  label,
  isDisabled = false,
  showLockWhenDisabled = false,
  options = [],
  value = null,
  onChange,
  placeholder,
}) => {
  const styles = useMemo(() => getSelectStyles(), []);

  return (
    <div>
      {label && (
        <label
          style={{
            color: "var(--color-themed-select-label)",
            fontSize: "var(--text-themed-select-label)",
          }}
          className="flex items-center justify-between font-medium mb-1.5"
        >
          <span>{label}</span>
          {isDisabled && showLockWhenDisabled && (
            <Lock
              size={11}
              style={{ color: "var(--color-themed-select-lock-icon)" }}
            />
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