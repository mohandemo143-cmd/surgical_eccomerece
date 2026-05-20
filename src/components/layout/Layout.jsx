// components/layout/Layout.jsx
import AnnouncementBar from "./AnnouncementBar";
import Header from "./Header";
import Footer from "./Footer";
import FloatingCTA from "./FloatingCTA";
import MobileBottomNav from "./MobileBottomNav";

export default function Layout({ children, minimal = false }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {!minimal && <AnnouncementBar />}
      {!minimal && <Header />}
      
      <main className="flex-1">{children}</main>
      
      <Footer />
      
      {!minimal && <FloatingCTA />}
      {!minimal && <MobileBottomNav />}
    </div>
  );
}