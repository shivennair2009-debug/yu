import type { AuraAnalysisResult } from "./types";

// ─────────────────────────────────────────────
// Supabase Mock (Phase 1)
// ─────────────────────────────────────────────
// Until the user provides a real NEXT_PUBLIC_SUPABASE_URL and ANON_KEY,
// we will mock the database using an in-memory map or localStorage 
// so the share feature works logically during local development.

const LOCAL_STORAGE_KEY = "aura_db_mock";

function getMockDb(): Record<string, AuraAnalysisResult> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveToMockDb(id: string, data: AuraAnalysisResult) {
  if (typeof window === "undefined") return;
  try {
    const db = getMockDb();
    db[id] = data;
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(db));
  } catch {
    // Ignore quota errors
  }
}

/**
 * Saves the Aura result to the database and returns a unique share ID.
 */
export async function saveAuraResult(result: AuraAnalysisResult): Promise<string> {
  // Generate a URL-friendly share ID based on their name + random string
  const safeName = result.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const randomSuffix = Math.random().toString(36).substring(2, 6);
  const shareId = `${safeName}-${randomSuffix}`;

  // In a real implementation with Supabase:
  // const { data, error } = await supabase.from('profiles').insert([result]).select()

  // For the MVP mock:
  saveToMockDb(shareId, result);

  return shareId;
}

/**
 * Retrieves the Aura result by share ID.
 */
export async function getAuraResult(id: string): Promise<AuraAnalysisResult | null> {
  // In a real implementation with Supabase:
  // const { data, error } = await supabase.from('profiles').select().eq('id', id).single()

  // For the MVP mock:
  const db = getMockDb();
  const profile = db[id];
  
  if (!profile) return null;
  return profile;
}
