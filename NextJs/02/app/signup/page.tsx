"use client";

import { useState, type FormEvent } from "react";
import { createNewUser } from "@/actions/user";
export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(null);

    if (!name.trim() || !email.trim()) {
      setStatus({
        type: "error",
        message: "Please enter both your name and email address.",
      });
      return;
    }

    setLoading(true);
    try {
      // const res = await fetch("/api/signup", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ name: name.trim(), email: email.trim() }),
      // });
      // const data = await res.json().catch(() => null);
      // if (!res.ok || data?.success === false) {
      //   setStatus({
      //     type: "error",
      //     message:
      //       data?.msg || "Could not create your account. Please try again.",
      //   });
      //   return;
      const data = await createNewUser({
        name: name.trim(),
        email: email.trim(),
      });

      if (!data.success) {
        setStatus({
          type: "error",
          message: "could not create account!",
        });
        return;
      }

      setStatus({
        type: "success",
        message: "Account created successfully.",
      });
      setName("");
      setEmail("");
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-[#F5EFE6] via-[#EFE6D8] to-[#E5D6C3] px-4 py-12 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-[#D8C7B2] bg-[#FBF8F3] p-8 sm:p-10 shadow-[0_20px_50px_-15px_rgba(62,39,35,0.18)]">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#EFE5D6] border border-[#D8C7B2]">
            <svg
              className="h-5 w-5 text-[#5C4033]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#3E2723]">
            Create your account
          </h1>
          <p className="mt-2 text-sm text-[#7D6556]">
            Enter your details below to get started.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-medium text-[#5C4033]"
            >
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Jane Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
              className="w-full rounded-lg border border-[#D5C3AC] bg-[#F5EFE6]/60 px-3.5 py-2.5 text-sm text-[#3E2723] placeholder-[#A89482] outline-none transition focus:border-[#8D6748] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#8D6748]/25 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-[#5C4033]"
            >
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="jane@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="w-full rounded-lg border border-[#D5C3AC] bg-[#F5EFE6]/60 px-3.5 py-2.5 text-sm text-[#3E2723] placeholder-[#A89482] outline-none transition focus:border-[#8D6748] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#8D6748]/25 disabled:opacity-60"
            />
          </div>

          {status && (
            <div
              role="status"
              className={`rounded-lg border px-3.5 py-2.5 text-sm ${
                status.type === "success"
                  ? "border-[#B9A48B] bg-[#EFE6D8] text-[#4A3228]"
                  : "border-[#C48B7B] bg-[#F6E4DE] text-[#6E2C1E]"
              }`}
            >
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-lg bg-[#5C4033] px-4 py-2.5 text-sm font-medium text-[#FBF8F3] shadow-sm transition hover:bg-[#4A3228] focus:outline-none focus:ring-2 focus:ring-[#8D6748] focus:ring-offset-2 focus:ring-offset-[#FBF8F3] active:bg-[#3E2723] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Sign up"}
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-[#8C7565]">
          By signing up, you agree to keep your account details up to date.
        </p>
      </div>
    </main>
  );
}
