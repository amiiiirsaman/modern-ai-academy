import { ReactNode } from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";
import { useSidebar } from "@/contexts/SidebarContext";

interface PageLayoutProps {
  children: ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  const { isSidebarOpen } = useSidebar();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <main className={`flex-1 pt-16 transition-all duration-300 ${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-0'}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
