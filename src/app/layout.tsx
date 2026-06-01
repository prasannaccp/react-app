import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import { AuthProvider } from "@/context/AuthContext";
import { QuoteProvider } from "@/context/QuoteContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
       <AuthProvider>
        <QuoteProvider>
          <Navbar />
           <main>{children}</main>
        </QuoteProvider>
      </AuthProvider>
      </body>
    </html>
  );
}