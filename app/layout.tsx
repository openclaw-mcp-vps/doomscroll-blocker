import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DoomScroll Blocker – Location-Based Social Media Time Limits",
  description: "Block social media unless you're physically outside. GPS-verified digital wellness for remote workers, students, and parents.",
  manifest: "/manifest.json"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0d1117" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0f0f8d4d-c097-43a3-985a-fc58da828854"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
