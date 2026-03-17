"use client";
import { useState } from "react";
import { Upload, FileText, X, Loader2, Download } from "lucide-react";

interface DiamondCertificateUploaderProps {
  certificatePdf?: string;
  onChange: (url: string) => void;
  diamondId: string;
}

export default function DiamondCertificateUploader({ 
  certificatePdf, 
  onChange, 
  diamondId 
}: DiamondCertificateUploaderProps) {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!diamondId) {
      alert("Please ensure the diamond has an ID before uploading.");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("diamondId", diamondId);

    try {
      const res = await fetch("/api/admin/upload/certificate", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.success) {
        onChange(data.url);
      } else {
        alert(`Failed to upload certificate: ${data.error}`);
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("An error occurred during upload.");
    } finally {
      setUploading(false);
      // Reset input
      e.target.value = "";
    }
  };

  const removeCertificate = () => {
    if (confirm("Are you sure you want to remove this certificate?")) {
      onChange("");
    }
  };

  return (
    <div className="space-y-4">
      {!certificatePdf ? (
        <div className="relative border-2 border-dashed border-[var(--color-platinum)] hover:border-[var(--color-blush)] rounded-sm p-6 transition-all bg-[var(--color-ivory-50)] flex flex-col items-center justify-center cursor-pointer">
          <input 
            type="file" 
            accept="application/pdf"
            onChange={handleFileChange}
            className="absolute inset-0 opacity-0 cursor-pointer"
            disabled={uploading}
          />
          {uploading ? (
            <Loader2 className="animate-spin text-[var(--color-blush)] mb-2" size={24} />
          ) : (
            <Upload className="text-[var(--color-platinum-600)] mb-2" size={24} />
          )}
          <p className="text-xs font-medium text-[var(--color-obsidian)]">
            {uploading ? "Uploading Certificate..." : "Click to upload Certificate (PDF)"}
          </p>
          <p className="text-[10px] text-[var(--color-platinum-600)] mt-1">
            Max 20MB
          </p>
        </div>
      ) : (
        <div className="flex items-center justify-between p-4 bg-white border border-[var(--color-platinum)] rounded-sm shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-sm bg-red-50 flex items-center justify-center text-red-500">
              <FileText size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[var(--color-obsidian)] truncate max-w-[200px]">
                {certificatePdf.split("/").pop()}
              </p>
              <p className="text-[10px] text-[var(--color-platinum-600)] uppercase tracking-widest">
                Certificate PDF
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a 
              href={certificatePdf} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 text-[var(--color-platinum-600)] hover:text-[var(--color-blush)] transition-colors"
              title="View Certificate"
            >
              <Download size={18} />
            </a>
            <button
              type="button"
              onClick={removeCertificate}
              className="p-2 text-[var(--color-platinum-600)] hover:text-red-500 transition-colors"
              title="Remove Certificate"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
