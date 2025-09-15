
import React from 'react';

interface SpinnerProps {
  className?: string;
  color?: 'primary' | 'on-accent';
}

export const Spinner: React.FC<SpinnerProps> = ({ className = 'w-5 h-5', color = 'primary' }) => {
  const colorClass = color === 'on-accent' ? 'border-t-[var(--accent-text)]' : 'border-t-[var(--accent-blue)]';
  
  return (
    <div className={`${className} nulix-spinner border-2 border-transparent ${colorClass} rounded-full`} role="status" aria-label="loading">
      <span className="sr-only">Loading...</span>
    </div>
  );
};
