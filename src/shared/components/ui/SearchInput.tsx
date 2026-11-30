import { useId, type KeyboardEventHandler, type Ref } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { useTranslation } from "../../i18n/useTranslation";
import styles from "./SearchInput.module.css";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** Accessible label (the field has no visible label by default). */
  ariaLabel?: string;
  /** Show a clear (×) button while there's text. */
  clearable?: boolean;
  /** Handle for callers that need to move focus into the field themselves. */
  inputRef?: Ref<HTMLInputElement>;
  /** Key handling on the field itself, for callers that act on Enter/Escape. */
  onKeyDown?: KeyboardEventHandler<HTMLInputElement>;
  className?: string;
}

/** Icon-prefixed search field with an optional clear button. */
export function SearchInput({
  value,
  onChange,
  placeholder,
  ariaLabel,
  clearable = true,
  inputRef,
  onKeyDown,
  className,
}: SearchInputProps) {
  const { t } = useTranslation();
  const inputId = useId();
  return (
    <div className={[styles.wrap, className].filter(Boolean).join(" ")}>
      <span className={styles.icon} aria-hidden>
        <FiSearch />
      </span>
      <label htmlFor={inputId} className="visuallyHidden">
        {ariaLabel ?? t("common:cta.search")}
      </label>
      <input
        id={inputId}
        ref={inputRef}
        type="search"
        className={styles.input}
        value={value}
        placeholder={placeholder ?? t("shared:searchInput.placeholder")}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
      />
      {clearable && value && (
        <button
          type="button"
          className={styles.clear}
          onClick={() => onChange("")}
          aria-label={t("shared:searchInput.clearAria")}
        >
          <FiX />
        </button>
      )}
    </div>
  );
}
