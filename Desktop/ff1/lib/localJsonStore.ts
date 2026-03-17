/**
 * Local JSON file store — development-mode data layer.
 *
 * Reads / writes JSON files from the `/data` directory at the project root.
 * When you're ready to switch to Supabase, replace the implementations of
 * readJsonFile / writeJsonFile (or swap the import) — nothing else changes.
 */

import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");

/**
 * Read and parse a JSON file from `/data/<filename>`.
 * Returns the parsed data, or `fallback` if the file doesn't exist or is
 * malformed.
 */
export function readJsonFile<T>(filename: string, fallback: T): T {
  try {
    const filePath = path.join(DATA_DIR, filename);
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/**
 * Write `data` as pretty-printed JSON to `/data/<filename>`.
 */
export function writeJsonFile<T>(filename: string, data: T): void {
  try {
    const filePath = path.join(DATA_DIR, filename);
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.warn(`Local file write failed (${filename}). This is expected in serverless environments like Vercel. Error:`, error);
  }
}
