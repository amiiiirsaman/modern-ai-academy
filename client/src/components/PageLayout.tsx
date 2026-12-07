import { ReactNode } from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";
import { useSidebar } from "@/contexts/SidebarContext";
import { useLocation } from "wouter";
import { sectionFromLocation } from "@/lib/sections";

interface PageLayoutProps {
  children: ReactNode;
  hideSidebar?: boolean;
}

export default function PageLayout({ children, hideSidebar = false }: PageLayoutProps) {
  const { isSidebarOpen } = useSidebar();
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation hideSidebar={hideSidebar} />
      <main data-section={sectionFromLocation(location)} className={`flex-1 pt-16 transition-all duration-300 ${!hideSidebar && isSidebarOpen ? 'lg:ml-64' : 'lg:ml-0'}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
