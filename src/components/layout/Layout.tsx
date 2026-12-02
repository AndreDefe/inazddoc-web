import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { NewsletterSticker } from "./NewsletterSticker";
import { OverlayScrollbar } from "./OverlayScrollbar";

export function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="site-aurora" aria-hidden />
      <div className="relative z-[1] flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <NewsletterSticker />
        <OverlayScrollbar />
      </div>
    </div>
  );
}
