import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Tool Selection for Business Problems",
  description: "Problem-first AI tool selection and feasibility guidance."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <main>
          <header>
            <div>
              <h1>AI Tool Selection for Business Problems</h1>
              <p>
                Structured decision-making to assess whether AI should be used and
                which approach fits real business constraints.
              </p>
            </div>
            <span className="badge">Problem-first guidance</span>
          </header>
          {children}
        </main>
      </body>
    </html>
  );
}
