import { storageSet } from "./storage";

const AUTH_KEY = "xpresso.auth.v1";

export function signIn({ email }: { email: string }): void {
  storageSet(AUTH_KEY, JSON.stringify({ email, signedInAt: Date.now() }));
}

