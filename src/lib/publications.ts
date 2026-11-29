import { supabase } from "@/lib/supabase";
import { PublicationItem } from "@/types/publication";

export async function getPaginatedItems(
  table: "news" | "posts",
  page: number = 1,
  pageSize: number = 9,
  category?: string,
  search?: string
): Promise<{
  items: PublicationItem[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
}> {
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from(table)
    .select("*", { count: "exact" })
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (category && category !== "all") {
    query = query.eq("category", category);
  }

  if (search && search.trim()) {
    query = query.or(`title.ilike.%${search.trim()}%,summary.ilike.%${search.trim()}%`);
  }

  const { data, count, error } = await query.range(from, to);

  if (error) {
    console.error(`[Publications] Error fetching from ${table}:`, error);
  }

  const totalPages = count ? Math.ceil(count / pageSize) : 0;

  return {
    items: (data as PublicationItem[]) || [],
    totalCount: count || 0,
    totalPages,
    currentPage: page,
  };
}

export async function getItemBySlug(
  table: "news" | "posts",
  slug: string
): Promise<PublicationItem | null> {
  const { data, error } = await supabase
    .from(table)
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error) {
    console.error(`[Publications] Error fetching ${table} item by slug (${slug}):`, error);
    return null;
  }

  return (data as PublicationItem) || null;
}

export async function getRecentItems(
  table: "news" | "posts",
  limit: number = 4,
  excludeSlug?: string
): Promise<PublicationItem[]> {
  let query = supabase
    .from(table)
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(limit);

  if (excludeSlug) {
    query = query.neq("slug", excludeSlug);
  }

  const { data } = await query;
  return (data as PublicationItem[]) || [];
}

export async function getAllCategories(table: "news" | "posts"): Promise<string[]> {
  const { data } = await supabase
    .from(table)
    .select("category")
    .eq("status", "published");

  if (!data) return [];
  const set = new Set<string>();
  data.forEach((item) => {
    if (item.category) set.add(item.category);
  });
  return Array.from(set);
}
