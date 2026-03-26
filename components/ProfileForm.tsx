"use client";

import { useRef } from "react";
import type { Profile } from "@/lib/profile";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { IconMapPin } from "./icons";

export function ProfileForm({
  profile,
  onChange,
}: {
  profile: Profile;
  onChange: (next: Profile) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onChange({ ...profile, profilePhotoUrl: reader.result as string });
    };
    reader.readAsDataURL(file);
  }
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-base font-semibold tracking-tight text-zinc-900">
          Edit Profile
        </h2>
        <p className="mt-1 text-sm text-zinc-600">
          This information powers your NFC landing page.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Name"
            placeholder="John Doe"
            value={profile.name}
            onChange={(e) => onChange({ ...profile, name: e.target.value })}
          />
          <Input
            label="Business Name"
            placeholder="XpressTap"
            value={profile.businessName}
            onChange={(e) =>
              onChange({ ...profile, businessName: e.target.value })
            }
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Phone Number"
            placeholder="+1 555 0100"
            value={profile.phoneNumber}
            onChange={(e) =>
              onChange({ ...profile, phoneNumber: e.target.value })
            }
          />
          <Input
            label="WhatsApp Number"
            hint="Optional"
            placeholder="+1 555 0100"
            value={profile.whatsappNumber}
            onChange={(e) =>
              onChange({ ...profile, whatsappNumber: e.target.value })
            }
          />
        </div>

        <Input
          label="Email"
          type="email"
          placeholder="you@company.com"
          value={profile.email}
          onChange={(e) => onChange({ ...profile, email: e.target.value })}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Instagram Link"
            hint="Link or @handle"
            placeholder="@yourbrand"
            value={profile.instagramLink}
            onChange={(e) =>
              onChange({ ...profile, instagramLink: e.target.value })
            }
          />
          <Input
            label="Website Link"
            hint="Domain or URL"
            placeholder="yourwebsite.com"
            value={profile.websiteLink}
            onChange={(e) =>
              onChange({ ...profile, websiteLink: e.target.value })
            }
          />
        </div>

        <Input
          label="Google Maps Location"
          placeholder="https://maps.google.com/?q=..."
          value={profile.googleMapsLocation}
          onChange={(e) =>
            onChange({ ...profile, googleMapsLocation: e.target.value })
          }
        />

        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-900">
            Profile Photo
          </label>
          <div className="flex items-center gap-4">
            {profile.profilePhotoUrl ? (
              <div className="h-14 w-14 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
                <img
                  src={profile.profilePhotoUrl}
                  alt="Profile photo"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => fileInputRef.current?.click()}
              >
                {profile.profilePhotoUrl ? "Change Photo" : "Upload Photo"}
              </Button>
              {profile.profilePhotoUrl ? (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => onChange({ ...profile, profilePhotoUrl: "" })}
                >
                  Remove
                </Button>
              ) : null}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoUpload}
            />
          </div>
        </div>

        <Textarea
          label="About / Description"
          placeholder="Tell people what you do, your specialties, and how to reach you."
          value={profile.about}
          onChange={(e) => onChange({ ...profile, about: e.target.value })}
        />

        {profile.googleMapsLocation.trim() ? (
          <a
            className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 hover:underline"
            href={profile.googleMapsLocation.trim()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconMapPin className="h-4 w-4" />
            Open Google Maps location
          </a>
        ) : null}
      </div>
    </div>
  );
}

