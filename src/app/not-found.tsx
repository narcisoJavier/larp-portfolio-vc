import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#E6EAE6] text-[#151E1C] flex flex-col items-center justify-center p-6 text-center">
      <div className="ceramic-glazed p-8 max-w-md w-full space-y-4 rounded-[2px]">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#B83B28] font-semibold">
          404
        </p>
        <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#151E1C]">
          Page not found
        </h1>
        <p className="text-sm text-[#36423E] leading-relaxed">
          That route does not exist on this portfolio.
        </p>
        <Link
          href="/"
          className="editorial-btn-primary w-full min-h-[44px] inline-flex items-center justify-center text-xs font-semibold uppercase tracking-wider rounded-[2px]"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
