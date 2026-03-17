"use client";
import { useState, useEffect } from "react";
import { 
  FileImage, 
  Trash2, 
  Search, 
  Grid, 
  List, 
  RefreshCw, 
  ExternalLink,
  Info,
  ChevronRight,
  FolderOpen
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface MediaFile {
  name: string;
  url: string;
  size: number;
  type: string;
  updatedAt: string;
  directory: string;
}

export default function MediaLibraryPage() {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [selectedDir, setSelectedDir] = useState<string>("all");

  const fetchMedia = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/media");
      if (res.ok) {
        setFiles(await res.json());
      }
    } catch (error) {
      console.error("Failed to load media", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleDelete = async (url: string) => {
    if (!confirm("Are you sure you want to permanently delete this file? This cannot be undone.")) return;
    
    try {
      const res = await fetch("/api/admin/media", {
        method: "DELETE",
        body: JSON.stringify({ url }),
      });
      if (res.ok) {
        setFiles(prev => prev.filter(f => f.url !== url));
      } else {
        alert("Failed to delete file");
      }
    } catch (error) {
      console.error("Delete error", error);
    }
  };

  const filteredFiles = files.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase());
    const matchesDir = selectedDir === "all" || f.directory === selectedDir;
    return matchesSearch && matchesDir;
  });

  const directories = ["all", ...new Set(files.map(f => f.directory))];

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--color-platinum-600)] mb-2">
            <ShoppingBag size={12} />
            <span>Asset Management</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-obsidian)]">
            Media Library
          </h1>
        </div>
        
        <div className="flex items-center gap-3">
          <button onClick={fetchMedia} className="btn-luxury btn-outline px-4 py-2 text-xs flex items-center gap-2">
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar / Filters */}
        <div className="lg:w-64 space-y-6">
          <div className="bg-white border border-[var(--color-platinum)] p-5 rounded-sm shadow-sm">
            <label className="block text-[10px] uppercase font-bold tracking-widest text-[var(--color-platinum-600)] mb-3">
              Search Assets
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-platinum-400)]" size={14} />
              <input 
                type="text" 
                placeholder="Filename..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-xs pl-9 pr-4 py-2.5 bg-[var(--color-ivory-50)] border border-[var(--color-platinum)] rounded-sm focus:border-[var(--color-blush)] outline-none transition-colors"
              />
            </div>
          </div>

          <div className="bg-white border border-[var(--color-platinum)] rounded-sm shadow-sm overflow-hidden">
            <div className="px-5 py-3 border-b border-[var(--color-platinum)] bg-[var(--color-ivory-50)]">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--color-obsidian)]">Categories</span>
            </div>
            <div className="p-2 space-y-1">
              {directories.map(dir => (
                <button
                  key={dir}
                  onClick={() => setSelectedDir(dir)}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-xs rounded-sm transition-colors ${
                    selectedDir === dir 
                      ? "bg-[var(--color-blush)] text-white" 
                      : "text-[var(--color-platinum-600)] hover:bg-[var(--color-ivory-100)]"
                  }`}
                >
                  <FolderOpen size={14} />
                  <span className="truncate flex-1 text-left">{dir === "all" ? "All Media" : dir}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="flex-1 space-y-4">
          <div className="flex items-center justify-between bg-white border border-[var(--color-platinum)] p-3 rounded-sm">
            <p className="text-xs font-medium text-[var(--color-platinum-600)]">
              Showing {filteredFiles.length} assets
            </p>
            <div className="flex items-center gap-1">
              <button 
                onClick={() => setView("grid")}
                className={`p-2 rounded-sm transition-colors ${view === "grid" ? "text-[var(--color-blush)] bg-[var(--color-blush)]/5" : "text-[var(--color-platinum-400)] hover:text-[var(--color-obsidian)]"}`}
              >
                <Grid size={18} />
              </button>
              <button 
                onClick={() => setView("list")}
                className={`p-2 rounded-sm transition-colors ${view === "list" ? "text-[var(--color-blush)] bg-[var(--color-blush)]/5" : "text-[var(--color-platinum-400)] hover:text-[var(--color-obsidian)]"}`}
              >
                <List size={18} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-20 flex flex-col items-center justify-center text-[var(--color-platinum-400)] bg-white border border-[var(--color-platinum)] border-dashed rounded-sm"
              >
                <RefreshCw size={40} className="animate-spin mb-4 opacity-50" />
                <p className="text-sm font-medium tracking-widest uppercase">Scanning Filesystem...</p>
              </motion.div>
            ) : filteredFiles.length === 0 ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-20 flex flex-col items-center justify-center text-[var(--color-platinum-400)] bg-white border border-[var(--color-platinum)] border-dashed rounded-sm"
              >
                <FileImage size={48} strokeWidth={1} className="mb-4 opacity-30" />
                <p className="text-sm font-medium">No media files found</p>
                <p className="text-[10px] mt-2 tracking-widest uppercase">Try a different search or filter</p>
              </motion.div>
            ) : view === "grid" ? (
              <motion.div 
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6"
              >
                {filteredFiles.map((file) => (
                  <motion.div 
                    layout
                    key={file.url}
                    className="group bg-white border border-[var(--color-platinum)] p-3 rounded-sm shadow-sm hover:shadow-md transition-all hover:border-[var(--color-blush)]/30"
                  >
                    <div className="relative aspect-square mb-3 bg-[var(--color-ivory-100)] rounded-sm overflow-hidden border border-[var(--color-platinum)]">
                      {file.type === "image" ? (
                        <img src={file.url} alt={file.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-[var(--color-platinum-400)]">
                          <FileImage size={24} />
                          <span className="text-[10px] font-bold mt-2 uppercase tracking-widest">{file.type}</span>
                        </div>
                      )}
                      
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <a 
                          href={file.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-2 bg-white text-[var(--color-obsidian)] rounded-sm hover:bg-[var(--color-blush)] hover:text-white transition-colors"
                        >
                          <ExternalLink size={14} />
                        </a>
                        <button 
                          onClick={() => handleDelete(file.url)}
                          className="p-2 bg-white text-red-500 rounded-sm hover:bg-red-500 hover:text-white transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <p className="text-[11px] font-bold text-[var(--color-obsidian)] truncate" title={file.name}>{file.name}</p>
                      <div className="flex items-center justify-between text-[9px] text-[var(--color-platinum-600)] font-medium uppercase tracking-[0.05em]">
                        <span>{formatSize(file.size)}</span>
                        <span>{file.directory}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white border border-[var(--color-platinum)] rounded-sm overflow-hidden"
              >
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[var(--color-ivory-50)] border-b border-[var(--color-platinum)]">
                      <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-[var(--color-platinum-600)]">Asset</th>
                      <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-[var(--color-platinum-600)]">Size</th>
                      <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-[var(--color-platinum-600)]">Directory</th>
                      <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-[var(--color-platinum-600)] text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFiles.map((file) => (
                      <tr key={file.url} className="border-b border-[var(--color-platinum)] hover:bg-[var(--color-ivory-50)] transition-colors group">
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-sm overflow-hidden bg-[var(--color-ivory-100)] border border-[var(--color-platinum)]">
                              {file.type === "image" ? (
                                <img src={file.url} alt="" className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-[var(--color-platinum-400)]">
                                  <FileImage size={16} />
                                </div>
                              )}
                            </div>
                            <span className="text-xs font-medium text-[var(--color-obsidian)]">{file.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-3 text-xs text-[var(--color-platinum-600)]">{formatSize(file.size)}</td>
                        <td className="px-6 py-3 text-xs text-[var(--color-platinum-600)] uppercase tracking-tighter">{file.directory}</td>
                        <td className="px-6 py-3 text-right">
                          <div className="flex justify-end items-center gap-2">
                            <a 
                              href={file.url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="p-1.5 text-[var(--color-platinum-600)] hover:text-[var(--color-blush)] transition-colors"
                            >
                              <ExternalLink size={16} />
                            </a>
                            <button 
                              onClick={() => handleDelete(file.url)}
                              className="p-1.5 text-[var(--color-platinum-400)] hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// Reuse nav item from layout but with Image icon
function ShoppingBag({ size }: { size: number }) {
  return <FileImage size={size} />;
}
