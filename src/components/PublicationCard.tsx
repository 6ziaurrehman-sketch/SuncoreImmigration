import React from "react";
import Link from "next/link";
import { PublicationItem } from "@/types/publication";

interface PublicationCardProps {
  item: PublicationItem;
  type: "news" | "blogs";
}

export default function PublicationCard({ item, type }: PublicationCardProps) {
  const detailHref = type === "news" ? `/news/${item.slug}` : `/blogs/${item.slug}`;
  const formattedDate = item.published_at
    ? new Date(item.published_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Recent";

  return (
    <article className="group bg-white rounded-2xl border border-[var(--line)] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
      {/* 1. Featured Image */}
      <Link href={detailHref} className="relative block h-52 w-full overflow-hidden bg-slate-100">
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-gradient-to-br from-slate-50 to-slate-100 p-4 text-center">
            <span className="text-3xl mb-1">🍁</span>
            <span className="font-bold text-xs tracking-wider text-slate-500 uppercase">
              Suncore Immigration
            </span>
          </div>
        )}
        {item.category && (
          <span className="absolute top-3 left-3 bg-[#d80621] text-white text-[11px] px-3 py-1 rounded-full font-bold shadow-sm tracking-wide">
            {item.category}
          </span>
        )}
      </Link>

      {/* 2. Content */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow">
        {/* Date and Author */}
        <div className="flex items-center gap-2 text-xs text-[var(--mut)] mb-2.5 font-medium">
          <span>{formattedDate}</span>
          <span>&bull;</span>
          <span className="truncate">{item.author || "Suncore Immigration"}</span>
        </div>

        {/* Title */}
        <h3 className="font-extrabold text-[var(--ink)] text-lg mb-2.5 leading-snug line-clamp-2 group-hover:text-[var(--red)] transition-colors">
          <Link href={detailHref}>{item.title}</Link>
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-[var(--mut)] line-clamp-3 mb-4 leading-relaxed flex-grow">
          {item.summary}
        </p>

        {/* Tags */}
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {item.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Read More Footer */}
        <div className="pt-3 border-t border-slate-100 mt-auto flex items-center justify-between">
          <Link
            href={detailHref}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--red)] group-hover:translate-x-1 transition-transform"
          >
            <span>Read Full Story</span>
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
