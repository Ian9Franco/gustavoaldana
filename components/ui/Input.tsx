import {
  forwardRef,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

interface FieldWrapperProps {
  label?: string;
  helperText?: string;
  error?: string;
  id?: string;
  required?: boolean;
}

const baseFieldClass =
  "w-full rounded-none border border-hairline bg-elevated/60 px-4 py-3 text-sm text-ink placeholder:text-ink-muted transition-colors duration-200 focus:border-ink focus:bg-elevated focus:outline-none disabled:cursor-not-allowed disabled:opacity-50";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & FieldWrapperProps;

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, helperText, error, id, className, required, ...props },
  ref
) {
  const fieldId = id ?? props.name;
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label htmlFor={fieldId} className="mono-label text-ink-secondary">
          {label}
          {required ? " *" : ""}
        </label>
      )}
      <input
        ref={ref}
        id={fieldId}
        required={required}
        aria-invalid={Boolean(error)}
        className={cn(
          baseFieldClass,
          error && "border-danger focus:border-danger",
          className
        )}
        {...props}
      />
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-ink-muted">{helperText}</p>
      ) : null}
    </div>
  );
});

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement> &
  FieldWrapperProps;

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, helperText, error, id, className, required, children, ...props },
  ref
) {
  const fieldId = id ?? props.name;
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label htmlFor={fieldId} className="mono-label text-ink-secondary">
          {label}
          {required ? " *" : ""}
        </label>
      )}
      <select
        ref={ref}
        id={fieldId}
        required={required}
        aria-invalid={Boolean(error)}
        className={cn(
          baseFieldClass,
          "appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2214%22%20height%3D%2214%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23111111%22%20stroke-width%3D%221.5%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:14px] bg-[right_14px_center] bg-no-repeat pr-10",
          error && "border-danger focus:border-danger",
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-ink-muted">{helperText}</p>
      ) : null}
    </div>
  );
});

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> &
  FieldWrapperProps;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    { label, helperText, error, id, className, required, rows = 4, ...props },
    ref
  ) {
    const fieldId = id ?? props.name;
    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label htmlFor={fieldId} className="mono-label text-ink-secondary">
            {label}
            {required ? " *" : ""}
          </label>
        )}
        <textarea
          ref={ref}
          id={fieldId}
          rows={rows}
          required={required}
          aria-invalid={Boolean(error)}
          className={cn(
            baseFieldClass,
            "resize-y min-h-[104px]",
            error && "border-danger focus:border-danger",
            className
          )}
          {...props}
        />
        {error ? (
          <p className="text-xs text-danger">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-ink-muted">{helperText}</p>
        ) : null}
      </div>
    );
  }
);
