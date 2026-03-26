import { safeJsonParse, storageGet, storageSet } from "./storage";

export type Profile = {
  name: string;
  businessName: string;
  phoneNumber: string;
  whatsappNumber: string;
  email: string;
  instagramLink: string;
  websiteLink: string;
  googleMapsLocation: string;
  profilePhotoUrl: string;
  about: string;
};

const PROFILE_KEY = "xpresso.profile.v1";

export const defaultProfile: Profile = {
  name: "",
  businessName: "",
  phoneNumber: "",
  whatsappNumber: "",
  email: "",
  instagramLink: "",
  websiteLink: "",
  googleMapsLocation: "",
  profilePhotoUrl: "",
  about: "",
};

export function loadProfile(): Profile {
  const raw = storageGet(PROFILE_KEY);
  const parsed = safeJsonParse<Profile>(raw);
  return { ...defaultProfile, ...(parsed ?? {}) };
}

export function saveProfile(profile: Profile): void {
  storageSet(PROFILE_KEY, JSON.stringify(profile));
}

