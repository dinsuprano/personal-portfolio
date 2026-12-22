import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  title: string;
}

export default function Button({ title, className = '', ...props }: ButtonProps) {
  return (
    <button className={className} {...props}>
      {title}
    </button>
  );
}
