"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { BookOpen } from "lucide-react";

import { useGetBlogsQuery } from "@/src/features/blogs/api/get-blogs";
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_VIEWPORT,
} from "@/src/shared/motion/motion-config";
import { BlogCard } from "./blog-card";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: (column: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.base,
      delay: column * 0.05,
      ease: MOTION_EASE,
    },
  }),
};

function BlogCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-[22px] border border-[#e3e6e8] bg-white animate-pulse">
      <div className="aspect-[16/10] w-full bg-[#eef0f2]" />
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 h-3.5 w-24 rounded bg-[#eef0f2]" />
        <div className="mb-3 h-5 w-4/5 rounded bg-[#eef0f2]" />
        <div className="mb-4 h-4 w-full rounded bg-[#eef0f2]" />
        <div className="mt-auto h-4 w-24 rounded bg-[#eef0f2]" />
      </div>
    </div>
  );
}

const INITIAL_PAGE_SIZE = 6;

export function BlogsGrid() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_PAGE_SIZE);
  const { data: blogs, isLoading, error } = useGetBlogsQuery({ pageSize: 50 });
  const t = useTranslations("BlogsPage.grid");

  const displayedBlogs = blogs?.slice(0, visibleCount) || [];
  const hasMore = blogs ? visibleCount < blogs.length : false;

  function handleLoadMore() {
    setVisibleCount((prev) => prev + 6);
  }

  return (
    <div className="mb-16">
      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:gap-7 lg:gap-8">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => <BlogCardSkeleton key={i} />)
          : displayedBlogs.map((blog, idx) => (
              <motion.div
                key={blog.id}
                custom={idx % 3}
                variants={cardVariants}
                initial="hidden"
                whileInView="show"
                viewport={MOTION_VIEWPORT}
              >
                <BlogCard blog={blog} />
              </motion.div>
            ))}
      </div>

      {/* Error State */}
      {!isLoading && error && (
        <div
          role="alert"
          className="rounded-[22px] border border-[#f5c7bf] bg-[#fff4f0] px-6 py-14 text-center"
        >
          <p className="text-base font-bold text-[#b73d2b]">{t("error")}</p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !error && (!blogs || blogs.length === 0) && (
        <div className="rounded-[22px] border border-[#e3e6e8] bg-white px-6 py-16 text-center shadow-[0_10px_28px_rgba(38,50,59,0.04)]">
          <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-[#fff4f0] text-[#d54c36]">
            <BookOpen size={24} strokeWidth={2} />
          </span>
          <h2
            style={{ fontSize: "22px", lineHeight: 1.25 }}
            className="font-bold text-[#27323b]"
          >
            {t("empty")}
          </h2>
          <p className="mx-auto mt-2 max-w-[420px] text-[15px] text-[#68737b]">
            We&apos;re working on new riding guides and Hurghada travel stories.
            Check back soon.
          </p>
        </div>
      )}

      {/* View More Button */}
      {!isLoading && hasMore && (
        <div className="mt-12 sm:mt-14 flex justify-center">
          <button
            type="button"
            onClick={handleLoadMore}
            className="inline-flex items-center justify-center rounded-xl border border-[#e3e6e8] bg-white px-8 py-3.5 text-sm font-bold text-[#27323b] shadow-xs transition-all hover:border-[#d54c36] hover:bg-[#fff4f0] hover:text-[#d54c36] active:scale-95 cursor-pointer"
          >
            {t("viewMore")}
          </button>
        </div>
      )}
    </div>
  );
}
