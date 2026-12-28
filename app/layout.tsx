import Link from "next/link";
import "./globals.css";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}){
  return(
    <html lang="en">
      <body className="bg-gray-100">
        <header className="bg-blue-600 text-white p-5">
          <nav className="flex justify-center gap-8">
            <Link className="hover:text-yellow-300"href="/">Home</Link>
            <Link  className="hover:text-yellow-300" href="/about">About</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}