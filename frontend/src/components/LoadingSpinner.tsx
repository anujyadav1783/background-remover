import { motion } from 'framer-motion';

export default function LoadingSpinner({ text = 'Processing...' }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-6">
      {/* Spinner */}
      <div className="relative w-20 h-20">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-electric border-r-brand-cyan"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-2 rounded-full border-2 border-transparent border-b-brand-purple border-l-brand-deep"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute inset-4 rounded-full bg-brand-gradient/20 flex items-center justify-center"
        >
          <svg className="w-6 h-6 text-brand-electric" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </motion.div>
      </div>

      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-brand-gray text-sm font-medium"
      >
        {text}
      </motion.p>
    </div>
  );
}
