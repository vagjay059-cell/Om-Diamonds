"use client";
import { ArrowLeft, Save, RefreshCw } from "lucide-react";
import Link from "next/link";

interface AdminPageHeaderProps {
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
  onSave?: () => void;
  onReset?: () => void;
  saving?: boolean;
  saved?: boolean;
  extraActions?: React.ReactNode;
}

export function AdminPageHeader({
  title,
  description,
  backHref = "/admin/homepage",
  backLabel = "Back to Homepage Manager",
  onSave,
  onReset,
  saving,
  saved,
  extraActions
}: AdminPageHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-6 w-full">
      <Link 
        href={backHref} 
        className="flex items-center gap-2 text-xs text-[var(--color-platinum-600)] hover:text-[var(--color-blush)] transition-colors w-fit"
      >
        <ArrowLeft size={14} /> {backLabel}
      </Link>
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-light text-[var(--color-obsidian)]">{title}</h1>
          <p className="text-sm text-[var(--color-platinum-600)] mt-1">{description}</p>
        </div>
        
        <div className="flex gap-3">
          {extraActions}
          {onReset && (
            <button 
              onClick={onReset} 
              className="btn-luxury btn-outline py-2 px-4 text-[0.65rem] flex items-center gap-2 uppercase tracking-widest font-bold"
            >
              <RefreshCw size={13} /> Reset
            </button>
          )}
          {onSave && (
            <button 
              onClick={onSave} 
              disabled={saving} 
              className="btn-luxury btn-primary py-2 px-6 flex items-center gap-2 text-xs uppercase tracking-widest font-bold min-w-[140px] justify-center"
            >
              <Save size={14} /> {saving ? "Saving..." : saved ? "✓ Saved" : "Save Changes"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
