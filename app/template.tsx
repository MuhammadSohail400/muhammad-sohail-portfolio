/**
 * Re-mounts on every navigation, so the entrance replays per route.
 * Pure CSS (see styles/layout/page-enter.css): content never waits for hydration.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
