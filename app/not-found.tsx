import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-start justify-center bg-ink px-6 md:px-10">
      <p className="mono mb-8 text-ash">
        <span className="text-cobalt">ERR</span> — SIGNAL NOT FOUND
      </p>
      <h1 className="display text-[clamp(5rem,22vw,20rem)] leading-none text-bone">
        404<span className="text-cobalt">.</span>
      </h1>
      <p className="mt-8 max-w-sm text-[15px] leading-relaxed text-ash">
        This route never made it past evaluation. The page you requested does
        not exist — or was retired from production.
      </p>
      <Link
        href="/"
        className="u-line mono mt-10 inline-block text-bone"
      >
        ← RETURN TO INDEX
      </Link>
    </main>
  );
}
