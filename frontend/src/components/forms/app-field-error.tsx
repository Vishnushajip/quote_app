import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { AppTheme } from '@/theme/app-theme';

interface AppFieldErrorProps {
  id?: string;
  message?: string;
}

export function AppFieldError({ id, message }: AppFieldErrorProps) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, y: -3 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -3 }}
          transition={{ duration: AppTheme.motion.durationFast }}
          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{message}</span>
        </motion.p>
      )}
    </AnimatePresence>
  );
}
