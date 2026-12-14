import Link from "next/link";
import "./styles.css";

export const metadata = {
  title: { default: "Supply Room", template: "%s | Supply Room" },
  description: "A small catalog of objects for everyday use.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="shell site-header">
          <Link className="wordmark" href="/">Supply Room</Link>
          <nav aria-label="Main navigation">
            <Link href="/">Catalog</Link>
          </nav>
        </header>
        <main className="shell">{children}</main>
      </body>
    </html>
  );
}
