import { Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ToastMessage } from '../types';

export function ToastContainer({ toasts }: { toasts: ToastMessage[] }) {
  return (
    <div
      id="toast-container"
      className="fixed top-6 right-6 z-[60] flex flex-col gap-2 pointer-events-none max-w-sm w-full px-4 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 60, scale: 0.96 }}
            animate={{ opacity: 1, x: 0,  scale: 1    }}
            exit={{    opacity: 0, x: 40, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="bg-black text-white px-4 py-3 shadow-xl flex items-center gap-3 pointer-events-auto"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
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
