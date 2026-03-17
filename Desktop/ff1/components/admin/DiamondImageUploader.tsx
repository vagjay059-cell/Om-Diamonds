"use client";
import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion, Reorder } from "framer-motion";
import { Upload, X, GripVertical, Loader2, Image as ImageIcon } from "lucide-react";

interface DiamondImageUploaderProps {
  images: { url: string; alt: string }[];
  onChange: (images: { url: string; alt: string }[]) => void;
  diamondId: string;
}

export default function DiamondImageUploader({ images, onChange, diamondId }: DiamondImageUploaderProps) {
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (!diamondId) {
      alert("Please ensure the diamond has an ID before uploading.");
      return;
    }

    setUploading(true);
    const newImages = [...images];

    for (const file of acceptedFiles) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("diamondId", diamondId);

      try {
        const res = await fetch("/api/admin/upload/diamond-image", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        if (data.success) {
          // Add with default alt text
          newImages.push({ 
            url: data.url, 
            alt: `Diamond ${diamondId} image ${newImages.length + 1}` 
          });
        } else {
          alert(`Failed to upload ${file.name}: ${data.error}`);
        }
      } catch (error) {
        console.error("Upload error:", error);
      }
    }

    onChange(newImages);
    setUploading(false);
  }, [diamondId, images, onChange]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
    },
    maxSize: 10 * 1024 * 1024,
  });

  const removeImage = (index: number) => {
    const next = [...images];
    next.splice(index, 1);
    onChange(next);
  };

  const updateAltText = (index: number, alt: string) => {
    const next = [...images];
    next[index] = { ...next[index], alt };
    onChange(next);
  };

  return (
    <div className="space-y-4">
      {/* Dropzone */}
      <div 
        {...getRootProps()} 
        className={`border-2 border-dashed rounded-sm p-8 transition-all flex flex-col items-center justify-center cursor-pointer
          ${isDragActive ? "border-[var(--color-blush)] bg-[var(--color-blush)]/5" : "border-[var(--color-platinum)] hover:border-[var(--color-blush)] bg-[var(--color-ivory-50)]"}
        `}
      >
        <input {...getInputProps()} />
        {uploading ? (
          <Loader2 className="animate-spin text-[var(--color-blush)] mb-3" size={32} />
        ) : (
          <Upload className="text-[var(--color-platinum-600)] mb-3" size={32} />
        )}
        <p className="text-sm font-medium text-[var(--color-obsidian)]">
          {uploading ? "Uploading images..." : "Drag & drop images here, or click to select"}
        </p>
        <p className="text-xs text-[var(--color-platinum-600)] mt-1">
          JPG, PNG, WEBP up to 10MB
        </p>
      </div>

      {/* Image List */}
      <Reorder.Group 
        axis="y" 
        values={images.map(img => img.url)} 
        onReorder={(newUrls) => {
          const reordered = newUrls.map(url => images.find(img => img.url === url)!);
          onChange(reordered);
        }}
        className="space-y-3"
      >
        {images.map((img, index) => (
          <Reorder.Item 
            key={img.url} 
            value={img.url}
            className="flex flex-col gap-3 bg-white border border-[var(--color-platinum)] p-3 rounded-sm group relative"
          >
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 cursor-grab active:cursor-grabbing text-[var(--color-platinum-400)]">
                <GripVertical size={18} />
              </div>
              
              <div className="w-16 h-16 rounded-sm overflow-hidden bg-[var(--color-ivory-100)] border border-[var(--color-platinum)] flex-shrink-0">
                <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-mono text-[var(--color-platinum-600)] truncate">
                  {img.url.split("/").pop()}
                </p>
                {index === 0 && (
                  <span className="inline-block mt-1 text-[8px] uppercase tracking-widest font-bold px-1.5 py-0.5 bg-[var(--color-blush)] text-white rounded-[2px]">
                    Primary Image
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => removeImage(index)}
                className="p-2 text-[var(--color-platinum-400)] hover:text-red-500 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex items-center gap-2 pl-6">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-platinum-600)] whitespace-nowrap">Alt Text:</span>
              <input 
                type="text" 
                value={img.alt} 
                onChange={(e) => updateAltText(index, e.target.value)}
                placeholder="Describe this image for SEO..."
                className="flex-1 text-xs p-1.5 border border-[var(--color-platinum)] rounded-sm focus:border-[var(--color-blush)] outline-none transition-colors"
              />
            </div>
          </Reorder.Item>
        ))}
      </Reorder.Group>

      {images.length === 0 && !uploading && (
        <div className="py-12 flex flex-col items-center justify-center text-[var(--color-platinum-400)] bg-[var(--color-ivory-50)] border border-[var(--color-platinum)] border-dashed rounded-sm">
          <ImageIcon size={40} strokeWidth={1} className="mb-2" />
          <p className="text-xs">No images uploaded yet</p>
        </div>
      )}
    </div>
  );
}
