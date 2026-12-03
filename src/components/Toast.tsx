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
            className="bg-white text-[#14161c] px-4 py-3 shadow-xl flex items-center gap-3 border border-[#e6e7ea] pointer-events-auto"
          >
            <div className="w-5 h-5 rounded-full bg-[#2b8bf2]/15 text-[#2b8bf2] flex items-center justify-center shrink-0">
              <Check strokeWidth={2.5} className="w-3.5 h-3.5 text-[#2b8bf2]" />
            </div>
            <p className="font-sans-tight text-xs font-medium text-[#14161c] flex-1 leading-snug">
              {toast.text}
            </p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
