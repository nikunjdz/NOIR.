import { Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ToastMessage } from '../types';

interface ToastProps {
  toasts: ToastMessage[];
}

export function ToastContainer({ toasts }: ToastProps) {
  return (
    <div
      id="toast-container"
      className="fixed top-6 right-6 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full px-4 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-black text-white px-4 py-3 rounded-md shadow-xl flex items-center gap-3 border border-gray-800 pointer-events-auto"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Check strokeWidth={2.5} className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <p className="font-jakarta text-xs font-medium tracking-wide text-gray-100 flex-1 leading-snug">
              {toast.text}
            </p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
