import Link from "next/link";
import { containerShell } from "../components/ui/Section";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className={`${containerShell("prose")} min-h-[70vh] pb-24 pt-36`}>
      <p className="text-[0.9375rem] text-content-subtle">404</p>
      <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-content sm:text-5xl">
        This page is not on the drawing set.
      </h1>
      <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-content-muted">
        The link may be old or mistyped. Press ⌘K (Ctrl K) to search labs,
        writing and notes, or start from one of these.
      </p>
      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
        <li><Link href="/" className="link">Home</Link></li>
        <li><Link href="/#security-labs" className="link">Labs</Link></li>
        <li><Link href="/blog" className="link">Writing</Link></li>
        <li><Link href="/#contact" className="link">Contact</Link></li>
      </ul>
    </div>
  );
}
