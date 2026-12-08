import Link from "next/link";
import { Mark } from "./Mark";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <nav>
        <div className="inner">
          <Link href="/" className="brand">
            <Mark />
            <span className="word display">Quorel</span>
          </Link>
        </div>
      </nav>
      <main className="legal">
        <div className="wrap">
          <Link href="/" className="back">← Back to the waitlist</Link>
          <h1 className="display">{title}</h1>
          <div className="meta">Last updated: {updated}</div>
          {children}
        </div>
      </main>
    </>
  );
}
