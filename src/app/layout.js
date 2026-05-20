// app/layout.js
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { AuthProvider } from "@/context/AuthContext";
import Layout from "@/components/layout/Layout";

export default function RootLayout({ children }) {
  return (
    <html
  lang="en"
  data-scroll-behavior="smooth"
>
      <body className="antialiased">
        <AuthProvider>
          <StoreProvider>
            <Layout>{children}</Layout>
          </StoreProvider>
        </AuthProvider>
      </body>
    </html>
  );
}