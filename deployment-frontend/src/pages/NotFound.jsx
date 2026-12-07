import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-slate-950 px-6 py-16 text-center text-white">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(49,46,129,0.55),transparent_55%)]"
      />

      <div className="relative z-10 w-full max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-300 sm:text-sm">
          404 <span className="mx-2 text-slate-600">·</span> Halaman tidak ditemukan
        </p>

        {/* Simple planet illustration */}
        <div
          aria-hidden="true"
          className="relative mx-auto my-5 grid h-64 w-full max-w-md place-items-center"
        >
          <div className="absolute h-40 w-40 rounded-full bg-linear-to-br from-indigo-300 via-indigo-600 to-indigo-950 shadow-[0_0_80px_rgba(99,102,241,0.35)]" />
          <div className="absolute h-24 w-64 rotate-[-24deg] rounded-[50%] border-2 border-indigo-200/70" />
          <span className="absolute right-[16%] top-8 animate-pulse text-3xl text-amber-200">
            ✦
          </span>
          <span className="absolute bottom-8 left-[14%] animate-pulse text-2xl text-indigo-200">
            ✧
          </span>
          <span className="relative z-10 text-8xl font-black leading-none tracking-[-0.09em] text-white drop-shadow-[0_0_24px_rgba(129,140,248,0.7)] sm:text-9xl">
            404
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Sepertinya kamu tersesat di luar angkasa.
        </h1>

        <p className="mx-auto mt-4 max-w-lg leading-7 text-slate-400">
          Halaman yang kamu cari mungkin sudah dipindahkan atau alamatnya salah.
          Mari kembali ke tempat yang aman.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-indigo-400 bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          <span aria-hidden="true">←</span>
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}