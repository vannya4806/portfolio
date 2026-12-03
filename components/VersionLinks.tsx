"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

type Key = "ai" | "ios" | "uiux";
const PATHS: Record<Key, string> = { ai: "/", ios: "/ios", uiux: "/uiux" };

/** Works out which version the visitor is in: from the URL (/ios, /uiux) or ?v= on case studies. */
export function useVersion(): Key {
  const pathname = usePathname();
  const params = useSearchParams();
  if (pathname === "/ios" || pathname.startsWith("/ios/")) return "ios";
  if (pathname === "/uiux" || pathname.startsWith("/uiux/")) return "uiux";
  const v = params.get("v");
  return v === "ios" || v === "uiux" ? v : "ai";
}

const base = (k: Key) => (k === "ai" ? "/" : PATHS[k]);

export function NavLinks({ certificates }: { certificates: Record<Key, boolean> }) {
  const v = useVersion();
  const home = base(v);
  return (
    <>
      <Link href={`${home}#work`}>/work</Link>
      <Link href={`${home}#experience`}>/experience</Link>
      {certificates[v] && <Link href={`${home}#certificates`}>/certificates</Link>}
      <Link href={`${home}#contact`}>/contact</Link>
    </>
  );
}

export function LogoLink({ children, className }: { children: React.ReactNode; className?: string }) {
  const v = useVersion();
  return (
    <Link href={base(v)} className={className}>
      {children}
    </Link>
  );
}

/** Back and "next project" links on a case study, kept inside the version the visitor came from. */
export function CaseStudyNav({
  slug,
  order,
  titles,
  part,
}: {
  slug: string;
  order: Record<Key, string[]>;
  titles: Record<string, string>;
  part: "top" | "bottom";
}) {
  const v = useVersion();
  const home = base(v);
  const query = v === "ai" ? "" : `?v=${v}`;

  if (part === "top") return <Link href={`${home}#work`}>← /work</Link>;

  const list = order[v].includes(slug) ? order[v] : order.ai;
  const i = list.indexOf(slug);
  const next = i >= 0 && list.length > 1 ? list[(i + 1) % list.length] : null;

  return (
    <>
      <Link href={`${home}#work`} className="muted">
        ← all projects
      </Link>
      {next && next !== slug && (
        <Link href={`/projects/${next}${query}`}>next: {titles[next]} →</Link>
      )}
    </>
  );
}
