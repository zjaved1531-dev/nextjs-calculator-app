import "./globals.css";

export const metadata = {
  title: "Smart Calculator | Next.js App",
  description: "A simple Next.js calculator app deployed on Vercel by Zain Javed (SP24-BCS-098).",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased flex items-center justify-center min-h-screen p-4">
        {children}
      </body>
    </html>
  );
}
