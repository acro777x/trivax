import React from 'react';

interface StatusBadgeProps {
  status: string;
  type?: 'built' | 'pilot' | 'dev' | 'prototype' | 'spec';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  type = 'dev',
  className = '',
}) => {
  const styles = {
    built: {
      bg: 'bg-primary/10',
      border: 'border-primary/40',
      text: 'text-primary',
      dot: 'bg-primary',
    },
    pilot: {
      bg: 'bg-primary/10',
      border: 'border-moss/50',
      text: 'text-primary',
      dot: 'bg-primary',
    },
    prototype: {
      bg: 'bg-moss/15',
      border: 'border-moss/45',
      text: 'text-text',
      dot: 'bg-moss',
    },
    dev: {
      bg: 'bg-surface-2',
      border: 'border-moss/35',
      text: 'text-text-muted',
      dot: 'bg-moss',
    },
    spec: {
      bg: 'bg-surface',
      border: 'border-line',
      text: 'text-text-muted',
      dot: 'bg-text-muted',
    },
  }[type] || {
    bg: 'bg-surface',
    border: 'border-line',
    text: 'text-text-muted',
    dot: 'bg-moss',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium whitespace-nowrap border ${styles.bg} ${styles.border} ${styles.text} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
      <span>{status}</span>
    </span>
  );
};

export default StatusBadge;
