import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "AfriPedia 🌍",
  description: "Encyclopédie digitale africaine",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="bg-[#f9fafb] text-gray-900">
        <Navbar />

        <main className="min-h-screen max-w-8xl mx-auto px-0 py-6">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}