import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-semibold text-zinc-950">
          Nextjs Claude AI
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-zinc-700 hover:text-zinc-950"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-zinc-700 hover:text-zinc-950"
          >
            About
          </Link>
          <Link
            href="/service"
            className="text-sm font-medium text-zinc-700 hover:text-zinc-950"
          >
            Service
          </Link>

          <Link
            href="/login"
            className="inline-flex h-9 items-center rounded-md bg-zinc-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-zinc-900"
          >
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}

