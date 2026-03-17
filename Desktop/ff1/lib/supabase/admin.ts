import { createClient } from "@supabase/supabase-js";

/**
 * Privileged Supabase client for server-side admin operations.
 * Uses the secret SERVICE_ROLE_KEY to bypass RLS policies.
 * !!! NEVER use this on the client side !!!
 */
export function createAdminClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Missing Supabase admin credentials");
  }

  return createClient(supabaseUrl, supabaseKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
}
