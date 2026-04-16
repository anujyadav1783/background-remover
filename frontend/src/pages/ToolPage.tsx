import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ImageDropzone from '../components/ImageDropzone';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import ProcessingOverlay from '../components/ProcessingOverlay';
import CreditBadge from '../components/CreditBadge';
import { uploadImage, removeBackground } from '../services/bgRemover';
import { useAuth } from '../context/useAuth';
import { useCredits } from '../context/useCredits';
import { Link } from 'react-router-dom';

type ToolState = 'idle' | 'preview' | 'processing' | 'result' | 'error';

export default function ToolPage() {
  const { user } = useAuth();
  const { refreshCredits } = useCredits();
  const [state, setState] = useState<ToolState>('idle');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [originalPreview, setOriginalPreview] = useState<string>('');
  const [originalUrl, setOriginalUrl] = useState<string>('');
  const [processedUrl, setProcessedUrl] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setOriginalPreview(URL.createObjectURL(file));
    setState('preview');
    setError('');
  };

  const handleRemoveBackground = async () => {
    if (!selectedFile || !user) return;

    try {
      setState('processing');
      setError('');

      // Step 1: Upload to Cloudinary
      const uploadResult = await uploadImage(selectedFile);
      setOriginalUrl(uploadResult.url);

      // Step 2: Trigger background removal
      const bgResult = await removeBackground(uploadResult.url);
      setProcessedUrl(bgResult.processedUrl);
      setState('result');

      // Refresh credits
      refreshCredits();
    } catch (err: unknown) {
      const maybeResponseError =
        typeof err === 'object' && err !== null && 'response' in err
          ? (err as { response?: { data?: { error?: string } } }).response?.data?.error
          : undefined;
      const message = maybeResponseError || (err instanceof Error ? err.message : 'Something went wrong');
      setError(message);
      setState('error');
    }
  };

  const handleRetry = () => {
    setState('idle');
    setSelectedFile(null);
    setOriginalPreview('');
    setOriginalUrl('');
    setProcessedUrl('');
    setError('');
  };

  const handleDownload = async () => {
    if (!processedUrl) return;
    try {
      const response = await fetch(processedUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `oneclickbg-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // Fallback: open in new tab
      window.open(processedUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <ProcessingOverlay isVisible={state === 'processing'} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Background <span className="text-gradient">Remover</span>
          </h1>
          <p className="text-brand-gray">
            Upload your image and let AI do the magic
          </p>
          {user && (
            <div className="mt-4 flex justify-center">
              <CreditBadge />
            </div>
          )}
        </motion.div>

        {/* Auth Gate */}
        {!user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 text-center mb-8"
          >
            <p className="text-brand-gray mb-4">Please sign in to use the background remover</p>
            <div className="flex items-center justify-center gap-4">
              <Link to="/login" className="btn-brand !py-2 !px-6">
                <span>Sign In</span>
              </Link>
              <Link to="/signup" className="btn-outline !py-2 !px-6">
                Create Account
              </Link>
            </div>
          </motion.div>
        )}

        {/* Tool Area */}
        <AnimatePresence mode="wait">
          {/* IDLE: Show Dropzone */}
          {state === 'idle' && user && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <ImageDropzone onFileSelect={handleFileSelect} />
            </motion.div>
          )}

          {/* PREVIEW: Show original + remove button */}
          {state === 'preview' && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="glass-card p-6 rounded-2xl">
                <p className="text-brand-gray text-sm mb-4 text-center">Original Image Preview</p>
                <div className="max-w-lg mx-auto rounded-xl overflow-hidden border border-white/10">
                  <img
                    src={originalPreview}
                    alt="Original"
                    className="w-full h-auto max-h-[500px] object-contain bg-black/40"
                  />
                </div>
              </div>

              <div className="flex items-center justify-center gap-4">
                <button onClick={handleRetry} className="btn-outline !py-3 !px-6">
                  ← Choose Different
                </button>
                <button onClick={handleRemoveBackground} className="btn-brand !py-3 !px-8 text-lg" id="remove-bg-btn">
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Remove Background
                  </span>
                </button>
              </div>
            </motion.div>
          )}

          {/* RESULT: Show before/after + download */}
          {state === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Before/After Slider */}
              <div className="max-w-3xl mx-auto">
                <BeforeAfterSlider
                  beforeImage={originalUrl || originalPreview}
                  afterImage={processedUrl}
                />
              </div>

              {/* Side by Side Previews */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <div className="glass-card p-4 rounded-2xl">
                  <p className="text-brand-gray text-xs mb-3 text-center font-medium">ORIGINAL</p>
                  <div className="rounded-xl overflow-hidden border border-white/10">
                    <img
                      src={originalUrl || originalPreview}
                      alt="Original"
                      className="w-full h-auto max-h-[300px] object-contain bg-black/40"
                    />
                  </div>
                </div>
                <div className="glass-card p-4 rounded-2xl">
                  <p className="text-brand-cyan text-xs mb-3 text-center font-medium">PROCESSED</p>
                  <div
                    className="rounded-xl overflow-hidden border border-white/10"
                    style={{ background: 'repeating-conic-gradient(rgba(255,255,255,0.06) 0% 25%, transparent 0% 50%) 50% / 16px 16px' }}
                  >
                    <img
                      src={processedUrl}
                      alt="Processed"
                      className="w-full h-auto max-h-[300px] object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <button onClick={handleDownload} className="btn-brand !py-3 !px-8 text-lg" id="download-btn">
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download PNG
                  </span>
                </button>
                <button onClick={handleRetry} className="btn-outline !py-3 !px-6">
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Process Another
                  </span>
                </button>
              </div>
            </motion.div>
          )}

          {/* ERROR state */}
          {state === 'error' && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card p-8 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">Oops! Something went wrong</h3>
              <p className="text-brand-gray text-sm mb-6">{error}</p>
              <button onClick={handleRetry} className="btn-brand !py-3 !px-6">
                <span>Try Again</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
