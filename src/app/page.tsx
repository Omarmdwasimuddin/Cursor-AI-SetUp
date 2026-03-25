import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-50">
      <div className="flex-none">
        <SiteHeader />
      </div>

      <main className="flex-1 w-full">
        <section className="mx-auto w-full max-w-6xl px-4 pb-14 pt-10 sm:pb-16 sm:pt-14">
          <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-800 px-6 py-12 text-white shadow-sm">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
            <div className="relative">
              <p className="text-sm font-medium text-white/80">
                Nextjs + Prisma + Login
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Build and authenticate with confidence
              </h1>
              <p className="mt-4 max-w-2xl text-zinc-200">
                Fast login API using Prisma, password hashing, and JWT token for
                a clean start.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="/login"
                  className="inline-flex h-10 items-center justify-center rounded-md bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-100"
                >
                  Go to Login
                </a>
                <a
                  href="/service"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  View Services
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 pb-14">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-semibold text-zinc-950">
              Success Stories
            </h2>
            <p className="max-w-2xl text-zinc-600">
              A few examples of how users ship faster with a proper auth flow.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-zinc-200 bg-white p-6">
              <p className="text-sm font-medium text-zinc-950">Easy Setup</p>
              <p className="mt-2 text-sm text-zinc-600">
                Prisma schema + Prisma client connection is ready to go.
              </p>
              <p className="mt-4 text-sm text-zinc-700">
                Login works with clean error handling.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-6">
              <p className="text-sm font-medium text-zinc-950">Secure Login</p>
              <p className="mt-2 text-sm text-zinc-600">
                Password hashing verification using bcryptjs.
              </p>
              <p className="mt-4 text-sm text-zinc-700">
                JWT makes protected routes straightforward.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-6">
              <p className="text-sm font-medium text-zinc-950">
                Ship Faster
              </p>
              <p className="mt-2 text-sm text-zinc-600">
                Simple API response format for easy frontend integration.
              </p>
              <p className="mt-4 text-sm text-zinc-700">
                UI can switch between loading and error states.
              </p>
            </div>
          </div>
        </section>
      </main>

      <div className="flex-none">
        <SiteFooter />
      </div>
    </div>
  );
}
