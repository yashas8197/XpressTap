"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { ProfileForm } from "@/components/ProfileForm";
import { ProfilePreview } from "@/components/ProfilePreview";
import { Button } from "@/components/ui/Button";
import { loadProfile, saveProfile } from "@/lib/profile";
import { setProfile, setStatus, type RootState, type AppDispatch } from "@/lib/store";

export default function ProfilePage() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const profile = useSelector((state: RootState) => state.profile.data);
  const status = useSelector((state: RootState) => state.profile.status);

  useEffect(() => {
    dispatch(setProfile(loadProfile()));
  }, [dispatch]);

  const hasAnyData = useMemo(() => {
    return Object.values(profile).some((v) => v.trim().length > 0);
  }, [profile]);

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-10 text-zinc-900">
      <div className="mx-auto w-full max-w-5xl">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Your NFC Profile
            </h1>
            <p className="mt-1 text-sm text-zinc-600">
              Update details and preview how your NFC page will look.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              disabled={!hasAnyData}
              onClick={() => router.push("/nfc")}
            >
              Preview NFC Page
            </Button>
            <Button
              onClick={() => {
                saveProfile(profile);
                dispatch(setStatus("Saved to this device."));
                window.setTimeout(() => dispatch(setStatus(null)), 2500);
              }}
            >
              Save Profile
            </Button>
          </div>
        </header>

        {status ? (
          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            {status}
          </div>
        ) : null}

        <div className="mt-6 space-y-4">
          <ProfileForm profile={profile} onChange={(p) => dispatch(setProfile(p))} />
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold tracking-tight text-zinc-900">
                Live Preview
              </h2>
              <span className="text-xs text-zinc-500">Updates as you type</span>
            </div>
            <ProfilePreview profile={profile} />
          </div>
        </div>
      </div>
    </div>
  );
}
