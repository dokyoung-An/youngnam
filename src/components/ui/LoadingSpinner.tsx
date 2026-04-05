import { cn } from '@/lib/utils';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface LoadingSpinnerProps {
  size?: SpinnerSize;
  color?: string;
  fullScreen?: boolean;
}

const sizePx: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4 border-2',
  md: 'h-8 w-8 border-2',
  lg: 'h-12 w-12 border-[3px]',
};

export function LoadingSpinner({
  size = 'md',
  color = 'border-primary-500',
  fullScreen = false,
}: LoadingSpinnerProps) {
  const ring = (
    <div
      role="status"
      aria-label="Loading"
      className={cn(
        'animate-spin rounded-full border-gray-200 border-t-transparent',
        color,
        sizePx[size],
      )}
    />
  );

  if (fullScreen) {
    return (
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-white/70 backdrop-blur-sm"
        role="status"
        aria-label="Loading"
      >
        {ring}
      </div>
    );
  }

  return ring;
}
