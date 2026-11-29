import { DriftingCloud } from "./drifting-cloud";
import { SiteNav } from "./site-nav";

/**
 * The noon sky with the original cloud. The home page uses the tall version with the motto;
 * inner pages use a shorter band with the page title.
 */
export function SkyHeader({
  title,
  intro,
  size = "page",
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  size?: "home" | "page";
}) {
  const home = size === "home";
  return (
    <header className={`sky-noon relative overflow-hidden ${home ? "min-h-[var(--hero-min)]" : ""}`}>
      <DriftingCloud priority={home} />
      <div className="relative mx-auto max-w-content px-6 pt-8 sm:px-10">
        <SiteNav />
        <div className={home ? "max-w-[57rem] pt-28 pb-24 sm:pt-36" : "max-w-[50rem] pt-20 pb-14"}>
          {home ? (
            <h1 className="text-display">{title}</h1>
          ) : (
            <h1 className="text-h1">{title}</h1>
          )}
          {intro ? <div className={`mt-8 max-w-[34em] ${home ? "text-lead" : "text-body"}`}>{intro}</div> : null}
        </div>
      </div>
    </header>
  );
}
