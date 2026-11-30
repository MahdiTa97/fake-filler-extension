import React, { useRef, useState } from "react";

import { t } from "src/common/ui-i18n";
import Icon from "src/options/components/ui/Icon";

let idCounter = 0;

function useFieldId(provided?: string): string {
  const [generated] = useState(() => `ff-field-${(idCounter += 1)}`);
  return provided || generated;
}

export interface FieldProps {
  label?: React.ReactNode;
  htmlFor?: string;
  help?: React.ReactNode;
  error?: React.ReactNode;
  optional?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function Field({ label, htmlFor, help, error, optional, children, className }: FieldProps) {
  return (
    <div className={className ? `ff-field ${className}` : "ff-field"}>
      {label && (
        <div className="ff-field__label-row">
          <label className="ff-field__label" htmlFor={htmlFor}>
            {label}
          </label>
          {optional && <span className="ff-field__optional">{optional}</span>}
        </div>
      )}
      {children}
      {error ? (
        <p className="ff-field__error" role="alert">
          <Icon name="alert" size={14} />
          <span>{error}</span>
        </p>
      ) : (
        help && <p className="ff-field__help">{help}</p>
      )}
    </div>
  );
}

export interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
  mono?: boolean;
}

export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { invalid, mono, className, ...rest },
  ref
) {
  const classes = ["ff-input"];
  if (invalid) classes.push("is-invalid");
  if (mono) classes.push("u-mono", "force-ltr");
  if (className) classes.push(className);

  return <input ref={ref} className={classes.join(" ")} aria-invalid={invalid || undefined} {...rest} />;
});

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { invalid, className, ...rest },
  ref
) {
  return (
    <textarea
      ref={ref}
      className={["ff-input", "ff-textarea", invalid ? "is-invalid" : "", className || ""].join(" ").trim()}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
});

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  invalid?: boolean;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { invalid, className, children, ...rest },
  ref
) {
  return (
    <div className="ff-select-wrap">
      <select
        ref={ref}
        className={["ff-input", "ff-select", invalid ? "is-invalid" : "", className || ""].join(" ").trim()}
        aria-invalid={invalid || undefined}
        {...rest}
      >
        {children}
      </select>
      <Icon name="chevronDown" size={16} className="ff-select__chevron" />
    </div>
  );
});

export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: React.ReactNode;
  description?: React.ReactNode;
  id?: string;
}

export function Toggle({ checked, onChange, label, description, id }: ToggleProps) {
  const fieldId = useFieldId(id);

  return (
    <div className="ff-toggle-row">
      <div className="ff-toggle-row__text">
        <label className="ff-toggle-row__label" htmlFor={fieldId}>
          {label}
        </label>
        {description && <p className="ff-toggle-row__description">{description}</p>}
      </div>
      <button
        id={fieldId}
        type="button"
        role="switch"
        aria-checked={checked}
        className={checked ? "ff-switch is-on" : "ff-switch"}
        onClick={() => onChange(!checked)}
      >
        <span className="ff-switch__thumb" />
      </button>
    </div>
  );
}

export interface RadioOption<T extends string> {
  value: T;
  label: React.ReactNode;
  description?: React.ReactNode;
}

export interface RadioGroupProps<T extends string> {
  name: string;
  value: T;
  options: RadioOption<T>[];
  onChange: (value: T) => void;
  inline?: boolean;
}

export function RadioGroup<T extends string>({ name, value, options, onChange, inline }: RadioGroupProps<T>) {
  return (
    <div className={inline ? "ff-radio-group ff-radio-group--inline" : "ff-radio-group"} role="radiogroup">
      {options.map((option) => (
        <label key={option.value} className={option.value === value ? "ff-radio is-selected" : "ff-radio"}>
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
          />
          <span className="ff-radio__dot" aria-hidden="true" />
          <span className="ff-radio__text">
            <span className="ff-radio__label">{option.label}</span>
            {option.description && <span className="ff-radio__description">{option.description}</span>}
          </span>
        </label>
      ))}
    </div>
  );
}

export interface ChipInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  id?: string;
  invalid?: boolean;
  ariaLabel?: string;
}

export function ChipInput({ value, onChange, placeholder, id, invalid, ariaLabel }: ChipInputProps) {
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function commit(raw: string) {
    const parts = raw
      .split(/[,\n]/)
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    if (parts.length === 0) {
      return;
    }

    const next = value.slice();
    parts.forEach((part) => {
      if (next.indexOf(part) === -1) {
        next.push(part);
      }
    });
    onChange(next);
    setDraft("");
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      commit(draft);
    } else if (event.key === "Backspace" && draft === "" && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  }

  return (
    <div
      className={invalid ? "ff-chips is-invalid" : "ff-chips"}
      onClick={() => inputRef.current && inputRef.current.focus()}
    >
      {value.map((chip) => (
        <span className="ff-chip ff-chip--removable" key={chip}>
          <span className="ff-chip__text">{chip}</span>
          <button
            type="button"
            className="ff-chip__remove"
            aria-label={`${t("common.remove")}: ${chip}`}
            onClick={(event) => {
              event.stopPropagation();
              onChange(value.filter((item) => item !== chip));
            }}
          >
            <Icon name="x" size={12} />
          </button>
        </span>
      ))}
      <input
        ref={inputRef}
        id={id}
        className="ff-chips__input"
        value={draft}
        aria-label={ariaLabel}
        placeholder={value.length === 0 ? placeholder : undefined}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => commit(draft)}
        onPaste={(event) => {
          const text = event.clipboardData.getData("text");
          if (text.indexOf(",") !== -1 || text.indexOf("\n") !== -1) {
            event.preventDefault();
            commit(text);
          }
        }}
      />
    </div>
  );
}
