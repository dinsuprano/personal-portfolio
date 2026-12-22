import type { TextareaHTMLAttributes } from 'react';

interface FormTextareaProps
  extends Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    'value' | 'onChange'
  > {
  label: string;
  textareaIdentifier: string;
  val?: string | number;
  onValueChange?: (value: string) => void;
}

export default function FormTextarea({
  label,
  textareaIdentifier,
  val,
  onValueChange,
  className = '',
  ...props
}: FormTextareaProps) {
  return (
    <div className={className}>
      <label
        className="block text-xs font-pixel uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5"
        htmlFor={textareaIdentifier}
      >
        {label}
      </label>
      <textarea
        className="w-full px-3.5 py-2 border-2 border-coder-border-light dark:border-coder-border-dark text-gray-900 dark:text-gray-100 bg-secondary-light dark:bg-primary-dark font-mono text-sm focus:ring-0 focus:border-coder-green-dark dark:focus:border-coder-green transition-colors"
        id={textareaIdentifier}
        name={textareaIdentifier}
        aria-label={textareaIdentifier}
        placeholder={`> ${label.toLowerCase()}...`}
        value={val}
        onChange={(e) => onValueChange?.(e.target.value)}
        cols={14}
        rows={5}
        {...props}
      />
    </div>
  );
}
