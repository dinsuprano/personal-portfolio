import type { InputHTMLAttributes } from 'react';

interface FormInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  label: string;
  inputIdentifier: string;
  val?: string | number;
  inputType?: string;
  onValueChange?: (value: string) => void;
}

export default function FormInput({
  label,
  inputIdentifier,
  val,
  inputType = 'text',
  onValueChange,
  className = '',
  ...props
}: FormInputProps) {
  return (
    <div className={className}>
      <label
        className="block mb-1.5 text-xs font-pixel uppercase tracking-wider text-gray-700 dark:text-gray-300"
        htmlFor={inputIdentifier}
      >
        {label}
      </label>
      <input
        className="w-full px-3.5 py-2 border-2 border-coder-border-light dark:border-coder-border-dark text-gray-900 dark:text-gray-100 bg-secondary-light dark:bg-primary-dark font-mono text-sm focus:ring-0 focus:border-coder-green-dark dark:focus:border-coder-green transition-colors"
        id={inputIdentifier}
        name={inputIdentifier}
        placeholder={`> ${label.toLowerCase()}...`}
        aria-label={inputIdentifier}
        type={inputType}
        value={val}
        onChange={(e) => onValueChange?.(e.target.value)}
        required
        {...props}
      />
    </div>
  );
}
