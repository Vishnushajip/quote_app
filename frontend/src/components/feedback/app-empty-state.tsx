'use client';

import { motion } from 'framer-motion';
import { Inbox } from 'lucide-react';
import type { ReactNode } from 'react';
import { AppTheme } from '@/theme/app-theme';

interface AppEmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function AppEmptyState({
  title,
  description,
  icon,
  action,
}: AppEmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: AppTheme.motion.durationBase, ease: AppTheme.motion.easeOut }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-strong bg-surface px-6 py-14 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary-soft text-text-muted">
        {icon ?? <Inbox className="h-6 w-6" />}
      </div>
      <h3 className="mt-4 text-base font-semibold text-text-primary">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-text-secondary">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </motion.div>
  );
}
