"use client";

import Image from "next/image";
import { BookOpen } from "lucide-react";

import { Link } from "@/src/i18n/navigation";
import { useGetBlogsQuery } from "@/src/features/blogs/api/get-blogs";
import { generateSlug } from "@/src/features/tours/utils/slugify";
import { RihlaReveal } from "@/src/features/rihla/components/rihla-reveal";
import { stripHtml } from "@/src/features/rihla/utils/homepage-utils";

export function BlogsSection() {
  const {
    data: backendBlogs = [],
    isLoading: isBlogsLoading,
    error: blogsError,
    refetch: refetchBlogs,
  } = useGetBlogsQuery({ pageSize: 3, pageNumber: 1 });

  return (
    <RihlaReveal>
      <section className="featured" id="blogs">
        <div className="wrap">
          <div className="section-title">
            <div>
              <div className="label">Travel guide</div>
              <h2>
                Stories &amp; <span>Guides</span>
              </h2>
            </div>
            <p>
              Tips, local insights and inspiration for planning your horseback
              and Red Sea adventures in Hurghada.
            </p>
          </div>

          <div className="featured-controls">
            <span className="demo-note">
              Latest articles from our travel guide.
            </span>
            <Link href="/blogs" className="link">
              View all articles →
            </Link>
          </div>

          {isBlogsLoading ? (
            <p className="demo-note">Loading articles...</p>
          ) : blogsError ? (
            <div className="demo-note">
              <p>Articles could not be loaded.</p>
              <button
                type="button"
                className="link"
                onClick={() => void refetchBlogs()}
              >
                Try again
              </button>
            </div>
          ) : backendBlogs.length === 0 ? (
            <div
              style={{
                borderRadius: "22px",
                border: "1px solid #e3e6e8",
                background: "#fff",
                padding: "48px 24px",
                textAlign: "center",
              }}
            >
              <span
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: "56px",
                  height: "56px",
                  margin: "0 auto 16px",
                  borderRadius: "16px",
                  background: "#eef8fc",
                  color: "#3898b8",
                }}
              >
                <BookOpen size={24} strokeWidth={2} />
              </span>
              <h3 style={{ fontSize: "22px", marginBottom: "8px" }}>
                No blogs available right now
              </h3>
              <p
                style={{
                  maxWidth: "420px",
                  margin: "0 auto",
                  fontSize: "15px",
                  color: "#68737b",
                }}
              >
                We&apos;re working on new riding guides and Hurghada travel
                stories. Check back soon.
              </p>
            </div>
          ) : (
            <div className="featured-grid">
              {backendBlogs.map((blog) => {
                const excerpt = stripHtml(blog.content || "");
                const imageUrl = blog.imageUrl || "/rihla/desert.webp";

                return (
                  <article className="program-card" key={blog.id}>
                    <div className="program-photo">
                      <Image
                        src={imageUrl}
                        alt={blog.title}
                        loading="lazy"
                        width={900}
                        height={600}
                        unoptimized
                      />
                      <span className="program-tag">Article</span>
                    </div>
                    <div className="program-content">
                      <div className="label">Soul Horses Journal</div>
                      <h3>{blog.title}</h3>
                      <p>
                        {excerpt ||
                          "Read our latest guide and tips for your Hurghada adventure."}
                      </p>
                      <div className="program-bottom">
                        <span className="demo-note">Read guide</span>
                        <Link
                          href={`/blogs/${generateSlug(blog.id, blog.title)}`}
                          className="button"
                        >
                          Read article
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </RihlaReveal>
  );
}
