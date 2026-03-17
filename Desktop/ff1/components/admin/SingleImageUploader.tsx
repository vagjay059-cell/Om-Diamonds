"use client";
import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, Loader2, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SingleImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  uploadType?: string; // e.g. "type" or "category"
  label?: string;
}

export default function SingleImageUploader({ value, onChange, uploadType = "general", label }: SingleImageUploaderProps) {
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", uploadType);

    try {
      const res = await fetch("/api/admin/upload/banner", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.success) {
        onChange(data.url);
      } else {
        alert(`Upload failed: ${data.error}`);
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Error uploading image");
    } finally {
      setUploading(false);
    }
  }, [uploadType, onChange]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
    },
    maxFiles: 1,
    multiple: false,
  });

  return (
    <div className="space-y-2">
      {label && <label className="block text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-platinum-600)]">{label}</label>}
      
      <div className="relative group">
        <AnimatePresence mode="wait">
          {value ? (
            <motion.div 
              key="preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative aspect-[21/9] w-full bg-[var(--color-ivory-100)] border border-[var(--color-platinum)] rounded-sm overflow-hidden"
            >
              <img src={value} alt="Banner Preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <div {...getRootProps()} className="cursor-pointer bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-4 py-2 rounded-sm text-xs font-bold tracking-widest uppercase border border-white/30 transition-all">
                  <input {...getInputProps()} />
                  Change Image
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); onChange(""); }}
                  className="bg-red-500/20 hover:bg-red-500/40 backdrop-blur-md text-white p-2 rounded-sm border border-red-500/30 transition-all"
                >
                  <X size={18} />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="dropzone"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="aspect-[21/9] w-full"
            >
              <div 
                {...getRootProps()}
                className={`
                  w-full h-full border-2 border-dashed rounded-sm flex flex-col items-center justify-center cursor-pointer transition-all
                  ${isDragActive ? "border-[var(--color-blush)] bg-[var(--color-blush)]/5 shadow-inner" : "border-[var(--color-platinum)] bg-[var(--color-ivory-50)] hover:border-[var(--color-blush)]"}
                `}
              >
                <input {...getInputProps()} />
                {uploading ? (
                  <div className="flex flex-col items-center">
                    <Loader2 size={32} className="animate-spin text-[var(--color-blush)] mb-3" />
                    <p className="text-xs font-bold tracking-widest uppercase text-[var(--color-blush)]">Uploading...</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center p-4 text-center">
                    <Upload size={32} className="text-[var(--color-platinum-400)] mb-3" />
                    <p className="text-sm font-medium text-[var(--color-obsidian)]">Click to upload or drag & drop</p>
                    <p className="text-[10px] text-[var(--color-platinum-600)] mt-2 uppercase tracking-tighter">High resolution banner recommended</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
