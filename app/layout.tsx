import Link from "next/link";
import "./globals.css";


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-black dark:bg-black dark:text-white font-sans">
        <header className="p-4 border-b border-gray-300 dark:border-gray-700 flex justify-between items-center">
          <h1 className="text-xl font-bold">Resume Pilot</h1>
          <nav className="space-x-4">
            <Link href="/">Home</Link>
            <Link href="/builder">Resume Builder</Link>
            <Link href="/assistant">AI Assistant</Link>
            <Link href="/subscription">Subscription</Link>
            <Link href="/manager">Manager</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}