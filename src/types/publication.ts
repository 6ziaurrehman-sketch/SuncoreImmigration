export interface PublicationItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string; // Sanitized HTML
  category: string;
  image_url: string | null; // Featured cover image
  author: string;
  status: "published" | "draft";
  tags: string[];
  views?: number;
  published_at: string;
  created_at: string;
  updated_at?: string;
}
