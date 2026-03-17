"use client";
import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import Papa from "papaparse";
import { 
  X, 
  Upload, 
  FileText, 
  Download, 
  AlertCircle, 
  CheckCircle2, 
  Loader2,
  FileSpreadsheet
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CsvImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function CsvImportModal({ isOpen, onClose, onSuccess }: CsvImportModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{
    created: number;
    updated: number;
    errors: { sku: string; error: string }[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setError(null);
      setResults(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/csv": [".csv"],
    },
    multiple: false,
  });

  const handleImport = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results: Papa.ParseResult<any>) => {
        try {
          // Process and sanitize data
          const processedData = results.data.map((row: any) => ({
            ...row,
            carat: row.carat ? parseFloat(row.carat) : 0,
            price: row.price ? parseInt(row.price) : 0,
            category: row.category ? row.category.split(",").map((s: string) => s.trim()) : [],
            tags: row.tags ? row.tags.split(",").map((s: string) => s.trim()) : [],
            is_available: row.is_available === "true" || row.is_available === "TRUE",
            is_featured: row.is_featured === "true" || row.is_featured === "TRUE",
            is_bead: row.is_bead === "true" || row.is_bead === "TRUE",
            carat_max: row.carat_max ? parseFloat(row.carat_max) : null,
            price_max: row.price_max ? parseInt(row.price_max) : null,
          }));

          const response = await fetch("/api/admin/diamonds/bulk", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(processedData),
          });

          const data = await response.json();

          if (response.ok) {
            setResults(data);
          } else {
            setError(data.error || "Failed to import diamonds");
          }
        } catch (err) {
          setError("Error processing or sending data");
        } finally {
          setLoading(false);
        }
      },
      error: (err: Error) => {
        setError(`CSV Parser Error: ${err.message}`);
        setLoading(false);
      },
    });
  };

  const handleDownloadExample = () => {
    window.location.href = "/api/admin/diamonds/example-csv";
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           onClick={onClose}
           className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-xl bg-white rounded-lg shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[var(--color-platinum)] bg-[var(--color-ivory-50)]">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[var(--color-blush)]/10 rounded-md">
                <FileSpreadsheet className="text-[var(--color-blush)]" size={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[var(--color-obsidian)]">Bulk Import</h2>
                <p className="text-xs text-[var(--color-platinum-600)]">Import or update diamonds via CSV</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
              <X size={20} />
            </button>
          </div>

          <div className="p-8">
            {!results ? (
              <div className="space-y-6">
                {/* Download Template */}
                <div className="flex items-center justify-between p-4 bg-blue-50/50 rounded-lg border border-blue-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-full">
                      <Download size={16} className="text-blue-600" />
                    </div>
                    <div className="text-sm">
                      <p className="font-semibold text-blue-900">Need a template?</p>
                      <p className="text-blue-700/70 text-xs">Download the example CSV to see the required format.</p>
                    </div>
                  </div>
                  <button 
                    onClick={handleDownloadExample}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 underline underline-offset-4"
                  >
                    Download Template
                  </button>
                </div>

                {/* Dropzone */}
                <div 
                  {...getRootProps()} 
                  className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all ${
                    isDragActive ? "border-[var(--color-blush)] bg-[var(--color-blush)]/5" : "border-[var(--color-platinum)] hover:border-[var(--color-platinum-600)]"
                  }`}
                >
                  <input {...getInputProps()} />
                  <div className="flex flex-col items-center gap-4">
                    <div className="p-4 bg-gray-50 rounded-full">
                      <Upload size={32} className="text-gray-400" />
                    </div>
                    {file ? (
                      <div className="flex items-center gap-2 text-[var(--color-obsidian)] font-semibold">
                        <FileText size={18} className="text-[var(--color-blush)]" />
                        {file.name}
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-[var(--color-obsidian)]">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-[var(--color-platinum-600)]">
                          CSV files only
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {error && (
                  <div className="flex items-start gap-2 p-3 bg-red-50 text-red-700 text-xs rounded-md border border-red-100">
                    <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
                    {error}
                  </div>
                )}

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={onClose}
                    className="flex-1 btn-luxury btn-outline"
                    disabled={loading}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleImport}
                    className="flex-[2] btn-luxury btn-primary gap-2"
                    disabled={!file || loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin" size={16} />
                        Importing...
                      </>
                    ) : (
                      <>
                        <Upload size={16} />
                        Start Import
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              /* Success View */
              <div className="space-y-6 text-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="p-4 bg-green-50 rounded-full">
                    <CheckCircle2 size={48} className="text-green-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[var(--color-obsidian)]">Import Completed</h3>
                    <p className="text-sm text-[var(--color-platinum-600)] mt-1">Your inventory has been updated.</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50/50 rounded-lg border border-green-100">
                    <p className="text-2xl font-bold text-green-700">{results.created}</p>
                    <p className="text-xs text-green-600 uppercase tracking-widest font-bold">Created</p>
                  </div>
                  <div className="p-4 bg-blue-50/50 rounded-lg border border-blue-100">
                    <p className="text-2xl font-bold text-blue-700">{results.updated}</p>
                    <p className="text-xs text-blue-600 uppercase tracking-widest font-bold">Updated</p>
                  </div>
                </div>

                {results.errors.length > 0 && (
                  <div className="text-left space-y-3">
                    <p className="text-xs font-bold text-red-600 uppercase tracking-widest">Errors ({results.errors.length})</p>
                    <div className="max-h-40 overflow-y-auto border border-red-50 rounded-md bg-red-50/20 divide-y divide-red-100">
                      {results.errors.map((err, idx) => (
                        <div key={idx} className="p-3 text-xs flex justify-between">
                          <span className="font-mono font-bold text-red-800">{err.sku}</span>
                          <span className="text-red-600">{err.error}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => {
                    onSuccess();
                    onClose();
                  }}
                  className="w-full btn-luxury btn-primary py-4"
                >
                  Return to Inventory
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
