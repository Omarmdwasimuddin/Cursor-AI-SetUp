import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200/70 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-zinc-600">
            (c) {new Date().getFullYear()} Nextjs Claude AI. All rights reserved.
          </div>

          <div className="flex items-center gap-5 text-sm text-zinc-600">
            <Link href="/about" className="hover:text-zinc-950">
              About
            </Link>
            <Link href="/service" className="hover:text-zinc-950">
              Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

