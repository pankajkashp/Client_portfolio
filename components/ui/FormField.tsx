import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type Option = { value: string; label: string };

type Base = { id: string; label: string; error?: string; hint?: string; className?: string };

type InputField = Base & { kind?: "input" } & Omit<ComponentPropsWithoutRef<"input">, "id" | "className">;
type TextareaField = Base & { kind: "textarea" } & Omit<ComponentPropsWithoutRef<"textarea">, "id" | "className">;
type SelectField = Base & { kind: "select"; options: Option[]; placeholder?: string } & Omit<
    ComponentPropsWithoutRef<"select">,
    "id" | "className"
  >;

export type FormFieldProps = InputField | TextareaField | SelectField;

const control =
  "w-full appearance-none rounded-none border-0 border-b bg-transparent px-0 pb-3 pt-2 font-serif text-body-l text-paper placeholder:text-steel transition-[border-color,box-shadow] duration-200 ease-out focus:outline-none focus-visible:outline-none focus:border-brass focus:shadow-[0_1px_0_0_var(--brass)] data-[demo=focus]:border-brass data-[demo=focus]:shadow-[0_1px_0_0_var(--brass)] disabled:opacity-40";

const ErrorIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0 text-rec">
    <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 4.5v4.5M8 11v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
  </svg>
);

export const FormField = (props: FormFieldProps) => {
  const { id, label, error, hint, className } = props;
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
  const stateClass = error ? "border-rec" : "border-paper-dim";
  const shared = { id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy };

  const renderControl = () => {
    if (props.kind === "textarea") {
      const { kind: _k, label: _l, error: _e, hint: _h, className: _c, id: _i, ...rest } = props;
      return <textarea {...rest} {...shared} rows={rest.rows ?? 4} className={cn(control, stateClass, "resize-y")} />;
    }
    if (props.kind === "select") {
      const { kind: _k, label: _l, error: _e, hint: _h, className: _c, id: _i, options, placeholder, ...rest } = props;
      return (
        <div className="relative">
          <select {...rest} {...shared} className={cn(control, stateClass, "pr-8")}>
            {placeholder ? <option value="">{placeholder}</option> : null}
            {options.map((o) => (
              <option key={o.value} value={o.value} className="bg-ink-raised">
                {o.label}
              </option>
            ))}
          </select>
          <svg aria-hidden="true" viewBox="0 0 12 8" className="pointer-events-none absolute right-1 top-1/2 w-3 -translate-y-1/2 text-paper-dim">
            <path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
      );
    }
    const { kind: _k, label: _l, error: _e, hint: _h, className: _c, id: _i, ...rest } = props;
    return <input {...rest} {...shared} className={cn(control, stateClass)} />;
  };

  return (
    <div className={cn("grid content-start gap-2", className)}>
      <label htmlFor={id} className="font-mono text-label uppercase text-steel">
        {label}
      </label>
      {renderControl()}
      {hint && !error ? (
        <p id={`${id}-hint`} className="font-mono text-label normal-case tracking-normal text-steel">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="flex items-start gap-2 font-mono text-[0.8125rem] text-paper">
          <ErrorIcon />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
};
