import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { auth } from "@/auth";
import { Providers } from "@/components/shared/providers";
import { AuthSessionProvider } from "@/components/shared/session-provider";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import "./globals.css";

export const dynamic = "force-dynamic";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "LostLink — Lost something? Let's reconnect.",
    template: "%s | LostLink",
  },
  description:
    "A neighbor-powered lost and found community. Report a missing item, help someone find theirs, and reconnect what matters.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = process.env.AUTH_SECRET ? await auth() : null;

  return (
    <html
      lang="en"
      className="scroll-smooth"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body className={`${inter.className} min-h-screen bg-bg text-ink`}>
        <AuthSessionProvider session={session}>
          <Providers>
            <Header />
            <main>{children}</main>
            <Footer />
          </Providers>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
