"use client";

import { AppImage } from "@/src/shared/components/app-image";
import { useTranslations } from "next-intl";
import { generateSlug } from "@/src/features/tours/utils/slugify";
import type { Blog } from "@/src/features/admin/blogs/types";
import { Link } from "@/src/i18n/navigation";

interface BlogCardProps {
  blog: Blog;
}

export function BlogCard({ blog }: BlogCardProps) {
  const t = useTranslations("Blogs");

  // Clean description snippet of markdown / HTML tags
  const cleanSnippet = (blog.content || blog.title || "")
    .replace(/<[^>]*>?/gm, "")
    .replace(/[#*_`~>[\]]/g, "")
    .trim();

  // Extract category or use default
  const category = blog.blogSections?.[0]?.title || t("defaultCategory");

  const slug = generateSlug(blog.id, blog.title);

  return (
    <Link href={`/blogs/${slug}`} className="group block h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#e3e6e8] bg-white shadow-[0_8px_24px_rgba(38,50,59,0.05)] transition-all duration-250 hover:-translate-y-1 hover:border-[#f0c7be] hover:shadow-[0_14px_34px_rgba(38,50,59,0.09)]">
        {/* Blog Image */}
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#f0f2f3]">
          <AppImage
            src={blog.imageUrl}
            alt={blog.title}
            fill
            fallbackLogoClassName="!h-auto !w-[65%] !max-h-none !max-w-[260px]"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />
        </div>

        {/* Content Body */}
        <div className="flex flex-1 flex-col p-6">
          {/* Category Tag */}
          <small className="mb-2 text-[11px] font-bold uppercase tracking-[0.09em] text-[#d54c36]">
            {category}
          </small>

          {/* Title */}
          <h3
            style={{ fontSize: "21px", lineHeight: 1.25, letterSpacing: "-0.025em" }}
            className="mb-2.5 line-clamp-2 font-bold text-[#27323b] transition-colors group-hover:text-[#d54c36]"
          >
            {blog.title}
          </h3>

          {/* Description snippet */}
          <p className="mb-5 line-clamp-3 text-[15px] leading-relaxed text-[#68737b]">
            {cleanSnippet || t("defaultDescription")}
          </p>

          {/* Read Article Cue */}
          <span
            style={{ color: "#d54c36" }}
            className="mt-auto inline-flex items-center gap-2 border-t border-[#eceff1] pt-4 text-sm font-bold transition-colors group-hover:text-[#b73d2b]"
          >
            <span>{t("readMore")}</span>
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </span>
        </div>
      </article>
    </Link>
  );
}
