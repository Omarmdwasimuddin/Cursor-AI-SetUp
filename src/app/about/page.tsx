import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-50">
      <SiteHeader />

      <main className="flex-1 w-full">
        <section className="mx-auto w-full max-w-6xl px-4 py-12">
          <h1 className="text-3xl font-semibold text-zinc-950">About</h1>
          <p className="mt-4 max-w-2xl text-zinc-600">
            This is a demo home page layout with a Prisma-backed login API.
            You can extend this section with your real product info.
          </p>

          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-semibold text-white hover:bg-zinc-900"
            >
              Back to Home
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

