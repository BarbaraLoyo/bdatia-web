import * as React from "react";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
  label?: string;
};

export const fieldClasses =
  "w-full rounded-lg border bg-white px-4 text-sm text-text-dark placeholder:text-slate-400 outline-none " +
  "border-slate-300 focus:border-brand focus:ring-2 focus:ring-brand/20";

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", error, label, id, ...props }, ref) => {
    const inputId = id || props.name;
    return (
      <div className="w-full">
        {label ? (
          <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-slate-700">
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          {...props}
          className={[fieldClasses, "h-11", error ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : "", className].join(" ")}
          aria-invalid={!!error}
        />
        {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : null}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
