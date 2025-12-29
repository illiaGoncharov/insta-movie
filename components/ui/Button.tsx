'use client';

import { forwardRef } from 'react';
import Link from 'next/link';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

// ============================================
// Типы
// ============================================

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<HTMLMotionProps<'button'>, keyof ButtonBaseProps> & {
    href?: never;
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<React.ComponentProps<typeof Link>, keyof ButtonBaseProps> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

// ============================================
// Стили
// ============================================

const variantStyles: Record<ButtonVariant, string> = {
  primary: cn(
    'bg-primary text-white',
    'hover:bg-primary-hover',
    'active:scale-[0.98]',
    'shadow-lg shadow-primary/25',
    'disabled:bg-primary/50 disabled:shadow-none'
  ),
  secondary: cn(
    'bg-bg-elevated text-text-primary',
    'border border-border',
    'hover:bg-bg-hover hover:border-border-focus',
    'disabled:bg-bg-elevated/50'
  ),
  ghost: cn(
    'bg-transparent text-text-secondary',
    'hover:text-text-primary hover:bg-bg-elevated',
    'disabled:text-text-muted'
  ),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-body-sm rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-body-md rounded-xl gap-2',
  lg: 'px-6 py-3 text-body-lg rounded-xl gap-2',
};

// ============================================
// Компонент
// ============================================

export const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(props, ref) {
  const {
    variant = 'primary',
    size = 'md',
    isLoading = false,
    leftIcon,
    rightIcon,
    className,
    children,
    disabled,
    ...rest
  } = props;

  const baseStyles = cn(
    'inline-flex items-center justify-center',
    'font-medium',
    'transition-all duration-200',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'focus-visible:outline-none focus-visible:ring-2',
    'focus-visible:ring-primary focus-visible:ring-offset-2',
    'focus-visible:ring-offset-bg'
  );

  const combinedClassName = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const content = (
    <>
      {isLoading ? (
        <Spinner className="w-4 h-4" />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      {children}
      {rightIcon && !isLoading && (
        <span className="shrink-0">{rightIcon}</span>
      )}
    </>
  );

  // Если есть href — рендерим как Link
  if ('href' in rest && rest.href) {
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={combinedClassName}
        {...(rest as Omit<React.ComponentProps<typeof Link>, 'className'>)}
      >
        {content}
      </Link>
    );
  }

  // Иначе — как button
  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={combinedClassName}
      disabled={disabled || isLoading}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      {...(rest as Omit<HTMLMotionProps<'button'>, 'className' | 'disabled'>)}
    >
      {content}
    </motion.button>
  );
});

// ============================================
// Spinner для loading состояния
// ============================================

function Spinner({ className }: { className?: string }) {
  return (
    <svg
      className={cn('animate-spin', className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

// ============================================
// Icon Button
// ============================================

interface IconButtonProps extends Omit<ButtonAsButton, 'leftIcon' | 'rightIcon' | 'children'> {
  icon: React.ReactNode;
  'aria-label': string;
}

export function IconButton({
  icon,
  variant = 'ghost',
  size = 'md',
  className,
  ...props
}: IconButtonProps) {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  return (
    <Button
      variant={variant}
      className={cn('!p-0', sizeMap[size], className)}
      {...props}
    >
      {icon}
    </Button>
  );
}
