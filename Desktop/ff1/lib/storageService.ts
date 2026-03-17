import { createAdminClient } from "./supabase/admin";

/**
 * Storage Service Abstraction
 * Now handles Supabase Storage instead of local filesystem.
 */
export const storageService = {
  /**
   * General purpose upload. 
   * Maps legacy 'uploads/...' directories to Supabase buckets.
   */
  async uploadFile(file: File, directory: string): Promise<string> {
    const supabase = createAdminClient();
    
    // 1. Determine the correct Supabase bucket
    let bucket = "website-assets"; // Default for general site content
    let folderPath = directory;

    if (directory.includes("certificates")) {
      bucket = "certificates";
    } else if (directory.includes("diamonds")) {
      bucket = "diamond-images";
    } else if (directory.includes("banners") || directory.includes("shapes") || directory.includes("education")) {
      bucket = "website-assets";
    }

    // 2. Clean up the folder path (standardize so we don't have nested 'uploads/uploads')
    const cleanFolder = folderPath
      .replace(/^uploads\//, "")
      .replace(/^\/uploads\//, "")
      .replace(/\/$/, ""); // Remove trailing slash
    
    const fileName = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
    const filePath = cleanFolder ? `${cleanFolder}/${fileName}` : fileName;

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      console.error(`Supabase Storage Error (${bucket}):`, error);
      throw new Error(`Upload failed: ${error.message}`);
    }

    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath);

    return publicUrl;
  },

  /**
   * Upload a diamond image to Supabase storage.
   */
  async uploadDiamondImage(file: File, diamondId: string): Promise<string> {
    return this.uploadFile(file, `diamonds/${diamondId}`);
  },

  /**
   * Upload a shape icon to Supabase storage.
   */
  async uploadShapeIcon(file: File): Promise<string> {
    return this.uploadFile(file, `shapes`);
  },

  /**
   * Delete any file from storage given its public URL.
   */
  async deleteFile(url: string): Promise<boolean> {
    try {
      const supabase = createAdminClient();
      
      const urlObj = new URL(url);
      const pathParts = urlObj.pathname.split('/');
      
      // Path usually follows: /storage/v1/object/public/[bucket]/[path]
      if (pathParts.length < 7) return false;
      
      const bucket = pathParts[5];
      const filePath = pathParts.slice(6).join('/');

      const { error } = await supabase.storage
        .from(bucket)
        .remove([filePath]);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error("Failed to delete file from Supabase:", error);
      return false;
    }
  },

  /**
   * Get the full URL.
   */
  getDiamondImageUrl(path: string): string {
    if (path.startsWith('http')) return path;
    return path;
  }
};


