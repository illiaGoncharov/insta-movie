'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// ============================================
// Linear Progress
// ============================================

interface ProgressProps {
  value: number; // 0-100
  className?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'gradient';
}

export function Progress({
  value,
  className,
  showLabel = false,
  size = 'md',
  variant = 'default',
}: ProgressProps) {
  const clampedValue = Math.max(0, Math.min(100, value));

  const sizeStyles = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };

  const variantStyles = {
    default: 'bg-progress-fill',
    gradient: 'bg-gradient-to-r from-primary to-primary-hover',
  };

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between text-body-sm text-text-secondary mb-2">
          <span>Прогресс</span>
          <span>{Math.round(clampedValue)}%</span>
        </div>
      )}
      <div className={cn('progress-track', sizeStyles[size])}>
        <motion.div
          className={cn('progress-fill', variantStyles[variant])}
          initial={{ width: 0 }}
          animate={{ width: `${clampedValue}%` }}
          transition={{
            type: 'spring',
            stiffness: 100,
            damping: 20,
          }}
        />
      </div>
    </div>
  );
}

// ============================================
// Step Progress (для этапов генерации)
// ============================================

interface Step {
  id: string;
  label: string;
  description?: string;
}

interface StepProgressProps {
  steps: Step[];
  currentStep: number; // 0-based index
  className?: string;
}

export function StepProgress({
  steps,
  currentStep,
  className,
}: StepProgressProps) {
  return (
    <div className={cn('space-y-4', className)}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;
        const isPending = index > currentStep;

        return (
          <motion.div
            key={step.id}
            className="flex items-start gap-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Step indicator */}
            <div className="relative flex flex-col items-center">
              <motion.div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center',
                  'border-2 transition-colors duration-300',
                  isCompleted && 'bg-success border-success',
                  isCurrent && 'bg-primary border-primary',
                  isPending && 'bg-bg-elevated border-border'
                )}
                animate={
                  isCurrent
                    ? {
                        boxShadow: [
                          '0 0 0 0 rgba(99, 102, 241, 0.4)',
                          '0 0 0 8px rgba(99, 102, 241, 0)',
                        ],
                      }
                    : {}
                }
                transition={
                  isCurrent
                    ? {
                        duration: 1.5,
                        repeat: Infinity,
                      }
                    : {}
                }
              >
                {isCompleted ? (
                  <CheckIcon className="w-4 h-4 text-white" />
                ) : isCurrent ? (
                  <motion.div
                    className="w-3 h-3 border-2 border-white border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                ) : (
                  <span className="text-caption text-text-muted">
                    {index + 1}
                  </span>
                )}
              </motion.div>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'w-0.5 h-8 mt-2',
                    isCompleted ? 'bg-success' : 'bg-border'
                  )}
                />
              )}
            </div>

            {/* Step content */}
            <div className="pt-1">
              <p
                className={cn(
                  'font-medium',
                  isCompleted && 'text-success',
                  isCurrent && 'text-text-primary',
                  isPending && 'text-text-muted'
                )}
              >
                {step.label}
              </p>
              {step.description && (
                <p className="text-body-sm text-text-muted mt-0.5">
                  {step.description}
                </p>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

// ============================================
// Circular Progress (для процентов)
// ============================================

interface CircularProgressProps {
  value: number; // 0-100
  size?: number;
  strokeWidth?: number;
  className?: string;
  showValue?: boolean;
}

export function CircularProgress({
  value,
  size = 120,
  strokeWidth = 8,
  className,
  showValue = true,
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-progress-track"
        />

        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          className="text-primary"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          style={{
            strokeDasharray: circumference,
          }}
          transition={{
            type: 'spring',
            stiffness: 100,
            damping: 20,
          }}
        />
      </svg>

      {/* Center value */}
      {showValue && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-display-sm font-display">
            {Math.round(value)}%
          </span>
        </div>
      )}
    </div>
  );
}

// ============================================
// Helper Icons
// ============================================

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={3}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}
