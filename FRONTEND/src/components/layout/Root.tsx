import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import { LangProvider } from "../../context/LangContext";
import Header from "./Header";
import Footer from "./Footer";
import FloatingCTA from "../ui/FloatingCTA";

export default function Root() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <LangProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <FloatingCTA />
      </div>
    </LangProvider>
  );
}
