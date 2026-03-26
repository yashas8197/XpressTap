"use client";

import type { ReactNode } from "react";
import type { Profile } from "@/lib/profile";
import { IconGlobe, IconInstagram, IconPhone, IconWhatsapp } from "./icons";

function normalizeUrl(maybeUrl: string): string {
  const raw = maybeUrl.trim();
  if (!raw) return "";
  if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
  return `https://${raw}`;
}

function normalizeInstagram(profile: Profile): string {
  const raw = profile.instagramLink.trim();
  if (!raw) return "";
  if (raw.includes("instagram.com")) return normalizeUrl(raw);
  const handle = raw.replace(/^@/, "");
  if (!handle) return "";
  return `https://instagram.com/${encodeURIComponent(handle)}`;
}

function whatsappHref(number: string): string {
  const digits = number.replace(/[^\d]/g, "");
  if (!digits) return "";
  return `https://wa.me/${digits}`;
}

export function ProfilePreview({ profile }: { profile: Profile }) {
  const website = normalizeUrl(profile.websiteLink);
  const instagram = normalizeInstagram(profile);
  const whatsapp = whatsappHref(profile.whatsappNumber || profile.phoneNumber);
  const tel = profile.phoneNumber.trim() ? `tel:${profile.phoneNumber.trim()}` : "";

  const displayName = profile.name.trim() || "Your Name";
  const displayBiz = profile.businessName.trim() || "Business Name";
  const photo =
    profile.profilePhotoUrl.trim() ||
    "https://images.unsplash.com/photo-1520975958225-5cc210d97c15?auto=format&fit=crop&w=256&h=256&q=80";

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
          {/* Use <img> so any remote URL works without Next image config. */}
          <img
            src={photo}
            alt="Profile photo"
            className="h-full w-full object-cover"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="min-w-0">
          <div className="truncate text-lg font-semibold tracking-tight text-zinc-900">
            {displayName}
          </div>
          <div className="truncate text-sm text-zinc-600">{displayBiz}</div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <ActionButton
          label="Call"
          icon={<IconPhone className="h-4 w-4" />}
          href={tel}
          disabled={!tel}
        />
        <ActionButton
          label="WhatsApp"
          icon={<IconWhatsapp className="h-4 w-4" />}
          href={whatsapp}
          disabled={!whatsapp}
        />
        <ActionButton
          label="Website"
          icon={<IconGlobe className="h-4 w-4" />}
          href={website}
          disabled={!website}
        />
        <ActionButton
          label="Instagram"
          icon={<IconInstagram className="h-4 w-4" />}
          href={instagram}
          disabled={!instagram}
        />
      </div>

      {profile.about.trim() ? (
        <p className="mt-4 text-sm leading-6 text-zinc-700">{profile.about}</p>
      ) : (
        <p className="mt-4 text-sm leading-6 text-zinc-500">
          Add an about/description to show it here.
        </p>
      )}
    </div>
  );
}

function ActionButton({
  href,
  label,
  icon,
  disabled,
}: {
  href: string;
  label: string;
  icon: ReactNode;
  disabled: boolean;
}) {
  const base =
    "inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-colors";

  if (disabled) {
    return (
      <span
        className={[
          base,
          "cursor-not-allowed border-zinc-200 bg-zinc-50 text-zinc-400",
        ].join(" ")}
      >
        {icon}
        {label}
      </span>
    );
  }

  return (
    <a
      className={[
        base,
        "border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50",
      ].join(" ")}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {icon}
      {label}
    </a>
  );
}
