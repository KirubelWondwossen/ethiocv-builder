"use client";

import { useId, type ReactNode } from "react";
import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { ChevronDown } from "lucide-react";

type LabelInputBaseProps = {
  label: ReactNode;
  required?: boolean;
  className?: string;
  id?: string;
  error?: string;
};

type InputProps = LabelInputBaseProps & {
  select?: false;
  textarea?: false;
  children?: never;
  rows?: never;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "children" | "className">;

type TextareaProps = LabelInputBaseProps & {
  select?: false;
  textarea: true;
  children?: never;
} & Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    "id" | "children" | "className" | "rows"
  > & {
    rows?: number;
  };

type SelectProps = LabelInputBaseProps & {
  select: true;
  textarea?: false;
  rows?: never;
} & Omit<
    SelectHTMLAttributes<HTMLSelectElement>,
    "id" | "children" | "className"
  > & {
    children?: ReactNode;
  };

export type LabelInputProps = InputProps | TextareaProps | SelectProps;

export default function LabelInput(props: LabelInputProps) {
  const {
    label,
    select = false,
    textarea = false,
    required = false,
    rows = 4,
    children,
    className = "",
    id,
    error,
    ...rest
  } = props;
  const generatedId = useId();
  const inputId = id || generatedId;

  const fieldClasses =
    "border rounded-lg shadow-sm outline-none bg-white text-gray-800 " +
    "placeholder:text-gray-400 transition-colors duration-200 px-3 py-2 text-sm sm:text-base w-full " +
    "disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed " +
    (error
      ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
      : "border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100");

  return (
    <div
      className={`flex flex-col gap-1 w-full items-start font-sans text-gray-700 ${className}`}
    >
      <label
        htmlFor={inputId}
        className="font-semibold text-sm sm:text-base text-gray-800"
      >
        {label}
        {required && <span className="text-primary-500 ml-0.5">*</span>}
      </label>

      {select && (
        <div className="relative w-full">
          <select
            id={inputId}
            required={required}
            aria-invalid={!!error}
            className={`${fieldClasses} appearance-none pr-9 cursor-pointer`}
            {...(rest as SelectHTMLAttributes<HTMLSelectElement>)}
          >
            {children}
          </select>
          <ChevronDown
            size={18}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </div>
      )}

      {textarea && !select && (
        <textarea
          id={inputId}
          required={required}
          rows={rows}
          aria-invalid={!!error}
          className={`${fieldClasses} resize-y`}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      )}

      {!select && !textarea && (
        <input
          id={inputId}
          required={required}
          aria-invalid={!!error}
          className={fieldClasses}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}

      {error && (
        <p aria-live="polite" className="text-xs text-red-500 mt-0.5">
          {error}
        </p>
      )}
    </div>
  );
}
