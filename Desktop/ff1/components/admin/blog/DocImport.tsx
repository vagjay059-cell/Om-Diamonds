"use client";

import React, { useState } from 'react';
import { Upload, FileText, Loader2, X } from 'lucide-react';
import mammoth from 'mammoth';
import { useDropzone } from 'react-dropzone';

interface DocImportProps {
  onImport: (data: {
    title: string;
    content: string;
    excerpt: string;
    slug: string;
  }) => void;
  onClose: () => void;
}

export default function DocImport({ onImport, onClose }: DocImportProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setLoading(true);
    setError(null);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.convertToHtml({ arrayBuffer });
      const html = result.value;

      const extractMetadata = (htmlStr: string) => {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = htmlStr;
        const titleEl = tempDiv.querySelector('h1, h2, h3, h4, p');
        const titleText = titleEl ? titleEl.textContent?.trim() || "Untitled Import" : "Untitled Import";
        const pEl = tempDiv.querySelector('p');
        const excerptText = pEl ? pEl.textContent?.substring(0, 160) + "..." : "";
        return { title: titleText, excerpt: excerptText };
      };

      const { title, excerpt } = extractMetadata(html);
      
      const slug = title
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_-]+/g, "-")
        .replace(/^-+|-+$/g, "");

      onImport({
        title,
        content: html,
        excerpt,
        slug
      });
    } catch (err) {
      console.error("DOC Import Error:", err);
      setError("Failed to convert the document. Please ensure it's a valid .docx file.");
    } finally {
      setLoading(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc']
    },
    multiple: false
  });

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-xl rounded-sm shadow-2xl relative overflow-hidden">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[var(--color-obsidian-400)] hover:text-[var(--color-obsidian)] transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-8">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-serif font-light text-[var(--color-obsidian)]">Import Blog from DOC</h2>
            <p className="text-sm text-[var(--color-obsidian-600)] mt-2">
              Upload a .doc or .docx file and we'll automatically convert it into a luxury blog post.
            </p>
          </div>

          <div 
            {...getRootProps()} 
            className={`
              border-2 border-dashed rounded-sm p-12 transition-all cursor-pointer text-center
              ${isDragActive ? 'border-[var(--color-blush)] bg-[var(--color-blush-50)]' : 'border-[var(--color-platinum)] hover:border-[var(--color-platinum-600)]'}
              ${loading ? 'pointer-events-none opacity-50' : ''}
            `}
          >
            <input {...getInputProps()} />
            
            <div className="flex flex-col items-center gap-4">
              {loading ? (
                <Loader2 className="w-12 h-12 text-[var(--color-blush)] animate-spin" />
              ) : (
                <div className="p-4 bg-[var(--color-ivory)] rounded-full text-[var(--color-blush)]">
                  <Upload size={32} />
                </div>
              )}
              
              <div>
                <p className="text-base font-medium text-[var(--color-obsidian)]">
                  {loading ? 'Converting your document...' : (isDragActive ? 'Drop the file here' : 'Click or drag file to upload')}
                </p>
                <p className="text-xs text-[var(--color-obsidian-600)] mt-1">
                  Supported formats: .DOCX, .DOC
                </p>
              </div>
            </div>
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-50 text-red-600 text-xs rounded-sm flex items-start gap-2 border border-red-100">
              <span className="font-bold">Error:</span> {error}
            </div>
          )}

          <div className="mt-8 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2 text-[var(--color-obsidian-400)]">
              <FileText size={16} />
              <span className="text-[0.65rem] uppercase font-bold tracking-widest">Auto Formatting</span>
            </div>
            <div className="w-px h-4 bg-[var(--color-platinum)]" />
            <div className="flex items-center gap-2 text-[var(--color-obsidian-400)]">
              <Upload size={16} />
              <span className="text-[0.65rem] uppercase font-bold tracking-widest">Image Extraction</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
