import { ButtonHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'white';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  fullWidth?: boolean;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  icon,
  fullWidth,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-pill font-bold transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none',
        {
          'bg-brand-blue text-white shadow-pop hover:bg-brand-blue-dark hover:shadow-lg':
            variant === 'primary',
          'bg-white text-brand-blue border-2 border-brand-blue hover:bg-brand-blue-light':
            variant === 'outline',
          'bg-transparent text-brand-navy hover:bg-surface-soft': variant === 'ghost',
          'bg-white text-brand-blue shadow-card hover:shadow-card-hover': variant === 'white',
        },
        {
          'text-sm px-4 py-2': size === 'sm',
          'text-base px-6 py-3': size === 'md',
          'text-lg px-8 py-4': size === 'lg',
        },
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
