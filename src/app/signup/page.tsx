"use client";

import Link from "next/link";
import { useState } from "react";
import { ToastViewport, useToast } from "@/components/Toast";

type SignupRequest = {
  email: string;
  password: string;
};

type SignupResponse =
  | { data: { id: string; email: string } }
  | { error: string };

export default function SignupPage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { toasts, addToast } = useToast();

  const onSubmit = async (formData: SignupRequest) => {
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const json = (await res.json().catch(() => null)) as unknown;
      if (!json || typeof json !== "object") {
        setError("Signup failed");
        addToast("error", "Signup failed");
        return;
      }

      const response = json as SignupResponse;
      if ("error" in response) {
        setError(response.error);
        addToast("error", response.error);
        return;
      }

      addToast("success", "Account created. Please login.");
      window.setTimeout(() => {
        window.location.href = "/login";
      }, 400);
    } catch {
      setError("Signup failed");
      addToast("error", "Signup failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 p-6">
      <ToastViewport toasts={toasts} />
      <div className="w-full max-w-md bg-white border border-zinc-200 rounded-xl p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h1 className="text-2xl font-semibold text-zinc-950">Sign Up</h1>
          <Link
            href="/login"
            className="text-sm text-zinc-600 hover:text-zinc-900 underline"
          >
            Login
          </Link>
        </div>

        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            void onSubmit({ email, password });
          }}
        >
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-zinc-800">Email</span>
            <input
              className="h-10 px-3 rounded-md border border-zinc-300 bg-white outline-none focus:ring-2 focus:ring-zinc-900/10"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-zinc-800">Password</span>
            <div className="flex items-center gap-2">
              <input
                className="h-10 flex-1 px-3 rounded-md border border-zinc-300 bg-white outline-none focus:ring-2 focus:ring-zinc-900/10"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="h-10 px-3 rounded-md border border-zinc-200 bg-white text-sm text-zinc-700 hover:bg-zinc-50"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </label>

          {error ? (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-3">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="h-10 rounded-md bg-zinc-950 text-white font-medium disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? "Creating..." : "Create account"}
          </button>
        </form>

        <div className="mt-4 text-sm text-zinc-600">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-zinc-950 underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

