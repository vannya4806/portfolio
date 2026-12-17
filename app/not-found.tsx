import Link from "next/link";
import { Header } from "@/components/Header";
import { Heatmap } from "@/components/Heatmap";
import { getProfile } from "@/lib/content";

export const metadata = { title: "Page not found" };

export default async function NotFound() {
  const profile = await getProfile();
  return (
    <Heatmap mode="search" className="nf">
      <Header name={profile.name} cv={profile.cv} nav={false} />
      <main id="main" className="wrap nf-inner">
        <p className="k">Error 404 · confidence: 0.00</p>
        <h1>
          Nothing to <i>detect</i> here.
        </h1>
        <p className="lead">
          The model looked everywhere on this page and found no match. The link may be old, or the
          project moved.
        </p>
        <div className="btn-row">
          <Link href="/" className="btn btn-dark">
            Back to home
          </Link>
          <Link href="/#work" className="btn">
            See my work
          </Link>
        </div>
      </main>
    </Heatmap>
  );
}
