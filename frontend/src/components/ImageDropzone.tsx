import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';

interface ImageDropzoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

const ACCEPTED_TYPES = {
  'image/png': ['.png'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/webp': ['.webp'],
};

const MAX_SIZE = 10 * 1024 * 1024; // 10MB

export default function ImageDropzone({ onFileSelect, disabled = false }: ImageDropzoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxSize: MAX_SIZE,
    maxFiles: 1,
    disabled,
  });

  const rejectionMessage = fileRejections.length > 0
    ? fileRejections[0].errors[0].code === 'file-too-large'
      ? 'File exceeds 10MB limit'
      : 'Invalid file type. Use PNG, JPG, JPEG, or WEBP'
    : null;

  return (
    <div className="w-full">
      <motion.div
        whileHover={!disabled ? { scale: 1.02 } : {}}
        whileTap={!disabled ? { scale: 0.98 } : {}}
        {...getRootProps({
          className: `relative cursor-pointer rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300 ${
            isDragActive
              ? 'border-brand-electric bg-brand-electric/10'
              : disabled
              ? 'border-white/5 bg-white/[0.02] cursor-not-allowed opacity-50'
              : 'border-white/20 bg-white/[0.03] hover:border-brand-electric/50 hover:bg-white/[0.05]'
          }`,
        })}
      >
        <input {...getInputProps()} id="image-upload-input" />
        
        {/* Upload Icon */}
        <div className="flex flex-col items-center gap-4">
          <motion.div
            animate={isDragActive ? { scale: 1.2, rotate: 5 } : { scale: 1, rotate: 0 }}
            className="w-20 h-20 rounded-2xl bg-brand-gradient/20 flex items-center justify-center"
          >
            <svg className="w-10 h-10 text-brand-electric" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </motion.div>

          <div>
            <p className="text-white font-semibold text-lg mb-1">
              {isDragActive ? 'Drop your image here' : 'Drag & drop your image here'}
            </p>
            <p className="text-brand-gray text-sm">
              or <span className="text-brand-electric underline">click to browse</span>
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs text-brand-gray mt-2">
            <span className="px-3 py-1 rounded-full bg-white/5">PNG</span>
            <span className="px-3 py-1 rounded-full bg-white/5">JPG</span>
            <span className="px-3 py-1 rounded-full bg-white/5">JPEG</span>
            <span className="px-3 py-1 rounded-full bg-white/5">WEBP</span>
            <span className="px-3 py-1 rounded-full bg-white/5">Max 10MB</span>
          </div>
        </div>
      </motion.div>

      {/* Error Message */}
      {rejectionMessage && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-400 text-sm mt-3 text-center"
        >
          ⚠️ {rejectionMessage}
        </motion.p>
      )}
    </div>
  );
}
