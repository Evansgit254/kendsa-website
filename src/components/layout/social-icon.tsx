import type { SocialPlatform } from "@/content/types";

export const socialNames: Record<SocialPlatform, string> = {
  facebook: "Facebook",
  x: "X",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  tiktok: "TikTok",
};

/**
 * The glyph for a social media platform, or null when there is none yet. Only
 * Instagram has one so far, because it is the only account the client has
 * supplied. A platform without a glyph shows its name as text instead.
 */
export function SocialIcon({ platform }: { platform: SocialPlatform }) {
  if (platform !== "instagram") return null;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5 shrink-0"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}
