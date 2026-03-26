import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[radial-gradient(1200px_600px_at_50%_-200px,#e2e8f0,transparent)] px-4 py-10 text-zinc-900">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.75),rgba(255,255,255,0.95))]" />
      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-md flex-col justify-center">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-zinc-900 text-white shadow-sm shadow-zinc-900/20">
            <span className="text-lg font-semibold tracking-tight">XT</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">
            XpressTap NFC Profile
          </h1>
          <p className="mt-2 text-sm text-zinc-600">
            Your digital NFC business card.
          </p>
        </div>

        <div className="text-center">
          <Link href="/sign-in">
            <Button className="w-full max-w-xs">Sign In</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
