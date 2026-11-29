"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  Sparkles,
} from "lucide-react";

type AuthMode = "login" | "register";

type AuthResponse = {
  user: {
    name: string;
    email: string;
  };
  token: string;
};

function isAuthResponse(value: unknown): value is AuthResponse {
  if (!value || typeof value !== "object") {
    return false;
  }

  const response = value as Record<string, unknown>;
  if (!response.user || typeof response.user !== "object") {
    return false;
  }

  const user = response.user as Record<string, unknown>;
  return (
    typeof user.name === "string" &&
    typeof user.email === "string" &&
    typeof response.token === "string"
  );
}

function getApiError(value: unknown): string | undefined {
  if (!value || typeof value !== "object") {
    return undefined;
  }

  const response = value as Record<string, unknown>;
  if (typeof response.error === "string") {
    return response.error;
  }

  if (Array.isArray(response.details)) {
    const messages = response.details.flatMap((detail: unknown) => {
      if (
        detail &&
        typeof detail === "object" &&
        "message" in detail &&
        typeof detail.message === "string"
      ) {
        return [detail.message];
      }

      return [];
    });

    if (messages.length > 0) {
      return messages.join(". ");
    }
  }

  return undefined;
}

export default function AuthForm({ mode }: { mode: AuthMode }) {
  const isRegister = mode === "register";
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState<AuthResponse["user"] | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");

    const apiBaseUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000")
      .trim()
      .replace(/\/+$/, "");
    const endpoint = isRegister ? "register" : "login";
    const payload = isRegister
      ? { name: name.trim(), phoneNumber: phoneNumber.trim(), email: email.trim(), password }
      : { email: email.trim(), password };

    try {
      let response: Response;
      try {
        response = await fetch(`${apiBaseUrl}/api/auth/${endpoint}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch (requestError) {
        if (requestError instanceof TypeError) {
          setError(
            "Tidak dapat terhubung ke server. Pastikan backend sedang berjalan, lalu coba lagi.",
          );
          return;
        }

        throw requestError;
      }

      let responseBody: unknown;
      try {
        responseBody = await response.json();
      } catch (parseError) {
        if (parseError instanceof SyntaxError) {
          setError("Server mengirim respons yang tidak dapat dibaca. Coba lagi nanti.");
          return;
        }

        throw parseError;
      }

      if (!response.ok) {
        setError(
          getApiError(responseBody) ??
            `Permintaan gagal (HTTP ${response.status}). Periksa data dan coba lagi.`,
        );
        return;
      }

      if (!isAuthResponse(responseBody)) {
        setError("Respons server tidak sesuai. Periksa konfigurasi API backend.");
        return;
      }

      setUser(responseBody.user);
      setPassword("");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f3f5f0] px-4 py-8 sm:px-6 lg:px-10">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_100px_-40px_rgba(19,60,53,0.35)] lg:min-h-[690px] lg:grid-cols-[0.94fr_1.06fr]">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#153f37] p-10 text-white lg:flex xl:p-14">
          <div className="absolute -right-32 -top-32 size-96 rounded-full border border-white/10" />
          <div className="absolute -right-16 -top-16 size-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-36 -left-28 size-80 rounded-full bg-[#9bc5a1]/10 blur-2xl" />

          <Link href="/" className="relative flex w-fit items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-[#e6b987] text-[#153f37]">
              <CalendarDays size={22} strokeWidth={2.2} />
            </span>
            <span className="text-xl font-semibold tracking-tight">NARAKARSA</span>
          </Link>

          <div className="relative max-w-md">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-[#d9ead9]">
              <Sparkles size={14} />
              Satu tempat untuk semua acara
            </span>
            <h1 className="text-4xl font-semibold leading-[1.13] tracking-tight xl:text-5xl">
              Acara hebat dimulai dari{" "}
              <span className="font-serif italic text-[#e6b987]">rencana</span>{" "}
              yang tepat.
            </h1>
            <p className="mt-5 max-w-sm text-base leading-7 text-white/65">
              Kelola acara, peserta, dan momen penting dengan lebih mudah bersama
              NARAKARSA.
            </p>
          </div>

          <div className="relative rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#e6b987]/15 text-[#e6b987]">
                <LockKeyhole size={19} />
              </span>
              <div>
                <p className="text-sm font-medium">Akses yang aman</p>
                <p className="mt-0.5 text-xs text-white/55">
                  Autentikasi akun melalui server NARAKARSA
                </p>
              </div>
              <Check className="ml-auto text-[#b8d7af]" size={19} />
            </div>
          </div>
        </aside>

        <section className="flex items-center justify-center px-6 py-10 sm:px-12 lg:px-14 xl:px-20">
          <div className="w-full max-w-md">
            <Link href="/" className="mb-10 inline-flex items-center gap-2 lg:hidden">
              <span className="flex size-9 items-center justify-center rounded-xl bg-[#153f37] text-[#e6b987]">
                <CalendarDays size={19} />
              </span>
              <span className="text-lg font-semibold tracking-tight text-[#183d35]">
                NARAKARSA
              </span>
            </Link>

            {user ? (
              <div className="py-8" role="status" aria-live="polite">
                <span className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-[#eaf4e8] text-[#2e7559]">
                  <Check size={28} strokeWidth={2.5} />
                </span>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#578269]">
                  {isRegister ? "Pendaftaran berhasil" : "Login berhasil"}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#183d35]">
                  {isRegister ? "Akunmu sudah siap." : `Halo, ${user.name}.`}
                </h2>
                <p className="mt-3 leading-6 text-[#718078]">
                  {isRegister
                    ? "Akun berhasil dibuat. Silakan masuk untuk mencoba login."
                    : "Kamu berhasil masuk menggunakan akun NARAKARSA."}
                </p>
                <p className="mt-5 rounded-xl bg-[#f5f7f4] px-4 py-3 text-sm text-[#40574b]">
                  {user.email}
                </p>
                {isRegister ? (
                  <Link
                    href="/login"
                    className="mt-7 flex h-12 items-center justify-center gap-2 rounded-xl bg-[#153f37] px-5 text-sm font-semibold text-white transition hover:bg-[#20564a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153f37]"
                  >
                    Lanjut ke login <ArrowRight size={17} />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => setUser(null)}
                    className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#153f37] px-5 text-sm font-semibold text-white transition hover:bg-[#20564a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153f37]"
                  >
                    Kembali ke halaman login
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <p className="text-sm font-medium text-[#578269]">
                    {isRegister ? "Mulai bersama NARAKARSA" : "Selamat datang kembali"}
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#183d35] sm:text-[2.1rem]">
                    {isRegister ? "Buat akun baru" : "Masuk ke akunmu"}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-[#7b8780]">
                    {isRegister
                      ? "Isi data berikut untuk mencoba proses pendaftaran."
                      : "Masukkan email dan password untuk melanjutkan."}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {isRegister && (
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium text-[#34483d]"
                      >
                        Nama lengkap
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Contoh: Pandu Arif"
                        value={name}
                        onChange={(event) => {
                          setName(event.target.value);
                          setError("");
                        }}
                        required
                        minLength={1}
                        maxLength={80}
                        className="h-12 w-full rounded-xl border border-[#dfe6df] bg-white px-4 text-sm text-[#183d35] outline-none transition placeholder:text-[#a3ada6] hover:border-[#bac9bd] focus:border-[#578269] focus:ring-4 focus:ring-[#578269]/10"
                      />
                    </div>
                  )}

                  {isRegister && (
                    <div className="space-y-2">
                      <label
                        htmlFor="phoneNumber"
                        className="text-sm font-medium text-[#34483d]"
                      >
                        Nomor telepon
                      </label>
                      <input
                        id="phoneNumber"
                        name="phoneNumber"
                        type="tel"
                        autoComplete="tel"
                        placeholder="Contoh: +62 812 3456 7890"
                        value={phoneNumber}
                        onChange={(event) => {
                          setPhoneNumber(event.target.value);
                          setError("");
                        }}
                        required
                        maxLength={20}
                        className="h-12 w-full rounded-xl border border-[#dfe6df] bg-white px-4 text-sm text-[#183d35] outline-none transition placeholder:text-[#a3ada6] hover:border-[#bac9bd] focus:border-[#578269] focus:ring-4 focus:ring-[#578269]/10"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-[#34483d]"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="nama@email.com"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        setError("");
                      }}
                      required
                      maxLength={254}
                      className="h-12 w-full rounded-xl border border-[#dfe6df] bg-white px-4 text-sm text-[#183d35] outline-none transition placeholder:text-[#a3ada6] hover:border-[#bac9bd] focus:border-[#578269] focus:ring-4 focus:ring-[#578269]/10"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="password"
                      className="text-sm font-medium text-[#34483d]"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete={isRegister ? "new-password" : "current-password"}
                        placeholder={isRegister ? "Minimal 8 karakter" : "Masukkan password"}
                        value={password}
                        onChange={(event) => {
                          setPassword(event.target.value);
                          setError("");
                        }}
                        required
                        minLength={isRegister ? 8 : 1}
                        className="h-12 w-full rounded-xl border border-[#dfe6df] bg-white px-4 pr-12 text-sm text-[#183d35] outline-none transition placeholder:text-[#a3ada6] hover:border-[#bac9bd] focus:border-[#578269] focus:ring-4 focus:ring-[#578269]/10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((visible) => !visible)}
                        aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                        className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-[#85938b] transition hover:text-[#183d35] focus-visible:outline-2 focus-visible:outline-[#578269]"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {isRegister && (
                      <p className="text-xs text-[#8a958f]">
                        Gunakan 8–72 byte. Password tidak pernah dikirim kembali
                        oleh server.
                      </p>
                    )}
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-[#f1d2c8] bg-[#fff7f4] px-4 py-3 text-sm leading-5 text-[#a84934]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={pending}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#153f37] px-5 text-sm font-semibold text-white shadow-[0_8px_18px_-10px_rgba(21,63,55,0.8)] transition hover:bg-[#20564a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153f37] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {pending ? (
                      <>
                        <LoaderCircle className="animate-spin" size={18} />
                        Memproses...
                      </>
                    ) : (
                      <>
                        {isRegister ? "Daftar sekarang" : "Masuk"}
                        <ArrowRight size={17} />
                      </>
                    )}
                  </button>
                </form>

                <p className="mt-7 text-center text-sm text-[#7b8780]">
                  {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
                  <Link
                    href={isRegister ? "/login" : "/register"}
                    className="font-semibold text-[#32634f] underline-offset-4 hover:underline"
                  >
                    {isRegister ? "Masuk" : "Daftar"}
                  </Link>
                </p>

              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
