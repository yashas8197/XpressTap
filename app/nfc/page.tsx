"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { loadProfile, type Profile } from "@/lib/profile";
import { Button } from "@/components/ui/Button";
import {
  IconGlobe,
  IconInstagram,
  IconMapPin,
  IconPhone,
  IconWhatsapp,
} from "@/components/icons";

function normalizeUrl(maybeUrl: string): string {
  const raw = maybeUrl.trim();
  if (!raw) return "";
  if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
  return `https://${raw}`;
}

function normalizeInstagram(instagramLink: string): string {
  const raw = instagramLink.trim();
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

export default function NfcPreviewPage() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    setProfile(loadProfile());
  }, []);

  const actions = useMemo(() => {
    const p = profile;
    if (!p) return null;
    const tel = p.phoneNumber.trim() ? `tel:${p.phoneNumber.trim()}` : "";
    const whatsapp = whatsappHref(p.whatsappNumber || p.phoneNumber);
    const website = normalizeUrl(p.websiteLink);
    const instagram = normalizeInstagram(p.instagramLink);
    const maps = normalizeUrl(p.googleMapsLocation);
    return { tel, whatsapp, website, instagram, maps };
  }, [profile]);

  if (!profile || !actions) {
    return (
      <div className="min-h-screen bg-zinc-950 px-4 py-10 text-white">
        <div className="mx-auto w-full max-w-md">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-white/80">Loading preview…</p>
          </div>
        </div>
      </div>
    );
  }

  const displayName = profile.name.trim() || "Your Name";
  const displayBiz = profile.businessName.trim() || "Business Name";
  const photo =
    profile.profilePhotoUrl.trim() ||
    "https://images.unsplash.com/photo-1520975958225-5cc210d97c15?auto=format&fit=crop&w=512&h=512&q=80";

  const hasAnyData = Object.values(profile).some((v) => v.trim().length > 0);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="mx-auto w-full max-w-md px-4 py-10">
        <div className="mb-5 flex items-center justify-between">
          <div className="text-sm text-white/70">NFC Preview</div>
          <Link
            href="/profile"
            className="text-sm font-semibold text-white/90 hover:text-white"
          >
            Edit Profile
          </Link>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[radial-gradient(600px_400px_at_50%_-100px,rgba(255,255,255,0.12),transparent)] p-6 shadow-[0_40px_120px_-60px_rgba(0,0,0,0.9)]">
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 overflow-hidden rounded-3xl border border-white/10 bg-white/5">
              <img
                src={photo}
                alt="Profile photo"
                className="h-full w-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="min-w-0">
              <div className="truncate text-xl font-semibold tracking-tight">
                {displayName}
              </div>
              <div className="truncate text-sm text-white/70">{displayBiz}</div>
            </div>
          </div>

          {profile.about.trim() ? (
            <p className="mt-4 text-sm leading-6 text-white/80">
              {profile.about}
            </p>
          ) : null}

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Action href={actions.tel} label="Call" icon={<IconPhone className="h-4 w-4" />} />
            <Action
              href={actions.whatsapp}
              label="WhatsApp"
              icon={<IconWhatsapp className="h-4 w-4" />}
            />
            <Action
              href={actions.website}
              label="Website"
              icon={<IconGlobe className="h-4 w-4" />}
            />
            <Action
              href={actions.instagram}
              label="Instagram"
              icon={<IconInstagram className="h-4 w-4" />}
            />
          </div>

          {actions.maps ? (
            <a
              href={actions.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white"
            >
              <IconMapPin className="h-4 w-4" />
              Open Location
            </a>
          ) : null}

          {!hasAnyData ? (
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
              No profile data found on this device. Go to{" "}
              <Link href="/profile" className="font-semibold text-white">
                Profile
              </Link>{" "}
              and save your info.
            </div>
          ) : null}
        </div>

        <div className="mt-6">
          <Button
            variant="dark"
            className="w-full rounded-2xl"
            onClick={() => window.print()}
          >
            Print / Share
          </Button>
        </div>
      </div>
    </div>
  );
}

function Action({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: ReactNode;
}) {
  const disabled = !href;

  if (disabled) {
    return (
      <span className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 text-sm font-semibold text-white/35">
        {icon}
        {label}
      </span>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 text-sm font-semibold text-white/90 transition-colors hover:bg-white/10"
    >
      {icon}
      {label}
    </a>
  );
}
