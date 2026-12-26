"use client";

import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import { getSiteSocialLinks } from "@/src/shared/config/site-settings";

export function ContactSocial() {
  const settings = useSiteSettings();
  const socialLinks = getSiteSocialLinks(settings).filter(
    (link) => link.name !== "WhatsApp",
  );

  if (socialLinks.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-[#e3e6e8] bg-white px-5 py-4 shadow-[0_6px_20px_rgba(38,50,59,0.04)]">
      <div>
        <span className="block text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#8c979f]">
          Follow us
        </span>
        <p className="text-sm font-bold text-[#27323b]">
          See our latest rides &amp; updates
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {socialLinks.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              title={link.name}
              className="grid size-10 place-items-center rounded-xl border border-[#e3e6e8] bg-[#fafbfc] text-[#27323b] transition-all hover:-translate-y-0.5 hover:border-[#d54c36] hover:bg-[#fff4f0] hover:text-[#d54c36]"
            >
              <Icon className="size-4.5" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
