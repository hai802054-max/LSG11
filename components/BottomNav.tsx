import Link from "next/link";

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-4 z-10 mx-auto grid max-w-sm grid-cols-2 gap-2 rounded-full border border-white/10 bg-slate-950/80 p-2 text-sm shadow-2xl backdrop-blur-xl">
      <Link href="/check-in" className="rounded-full bg-white px-4 py-3 text-center font-semibold text-slate-950">
        오늘 체크인
      </Link>
      <Link href="/records" className="rounded-full px-4 py-3 text-center font-semibold text-slate-200">
        기록 보기
      </Link>
    </nav>
  );
}
