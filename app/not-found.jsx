import { Label } from "../components/core";
export const metadata = {
  title: "Page not found | Naming.co.in",
  description:
    "Find naming services, project examples and articles from Naming.co.in.",
  robots: { index: false, follow: false },
};
export default function Missing() {
  return (
    <main className="wrap listing" id="main">
      <Label>404</Label>
      <h1>We couldn’t find that page.</h1>
      <div className="actions">
        <a className="btn accent" href="/">
          Go home
        </a>
        <a className="btn line" href="/naming-insights/">
          Browse insights
        </a>
      </div>
    </main>
  );
}
