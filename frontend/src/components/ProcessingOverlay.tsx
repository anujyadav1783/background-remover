import { motion } from 'framer-motion';
import LoadingSpinner from './LoadingSpinner';

interface ProcessingOverlayProps {
  isVisible: boolean;
  text?: string;
}

export default function ProcessingOverlay({ isVisible, text = 'AI is removing background...' }: ProcessingOverlayProps) {
  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-navy/80 backdrop-blur-md"
    >
      <div className="glass-card p-12 text-center">
        <LoadingSpinner text={text} />
        <p className="text-brand-gray text-xs mt-4">This may take a few seconds</p>
      </div>
    </motion.div>
  );
}
