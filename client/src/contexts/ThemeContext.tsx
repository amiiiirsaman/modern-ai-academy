import React, { createContext, useContext, useEffect, ReactNode } from "react";
import { useAuth } from "./AuthContext";
import i18n from "@/i18n";

interface ThemeContextType {
  applyTheme: (theme: string) => void;
  applyFontSize: (size: string) => void;
  applyHighContrast: (enabled: boolean) => void;
  applyLanguage: (lang: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { user, isAuthenticated, isLoading } = useAuth();

  // Apply theme based on setting
  const applyTheme = (theme: string) => {
    const root = document.documentElement;
    console.log("[Theme] Applying theme:", theme, "Current classes:", root.className);
    
    // Remove both classes first
    root.classList.remove("light", "dark");
    
    if (theme === "dark") {
      root.classList.add("dark");
    } else if (theme === "light") {
      root.classList.add("light");
    } else {
      // System preference
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (isDark) {
        root.classList.add("dark");
      } else {
        root.classList.add("light");
      }
    }
    
    console.log("[Theme] After applying:", root.className);
    localStorage.setItem("app_theme", theme);
  };

  // Apply font size
  const applyFontSize = (size: string) => {
    const root = document.documentElement;
    console.log("[Theme] Applying font size:", size);
    
    switch (size) {
      case "small":
        root.style.fontSize = "14px";
        break;
      case "large":
        root.style.fontSize = "18px";
        break;
      default:
        root.style.fontSize = "16px";
    }
    
    console.log("[Theme] Font size applied:", root.style.fontSize);
    localStorage.setItem("app_fontSize", size);
  };

  // Apply high contrast mode
  const applyHighContrast = (enabled: boolean) => {
    const root = document.documentElement;
    console.log("[Theme] Applying high contrast:", enabled);
    
    if (enabled) {
      root.classList.add("high-contrast");
    } else {
      root.classList.remove("high-contrast");
    }
    
    console.log("[Theme] Classes after contrast:", root.className);
    localStorage.setItem("app_highContrast", String(enabled));
  };

  // Apply language
  const applyLanguage = (lang: string) => {
    document.documentElement.setAttribute("lang", lang);
    localStorage.setItem("app_language", lang);
    
    // Update i18next language
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
    
    // Handle RTL for Arabic
    const isRtl = lang === "ar";
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  };

  // Apply settings on user load or from localStorage
  useEffect(() => {
    if (isLoading) return;

    if (isAuthenticated && user) {
      // Apply from user profile
      applyTheme(user.theme || "system");
      applyFontSize(user.fontSize || "medium");
      applyHighContrast(user.highContrast || false);
      applyLanguage(user.language || "en");
    } else {
      // Apply from localStorage for non-authenticated users
      const savedTheme = localStorage.getItem("app_theme") || "system";
      const savedFontSize = localStorage.getItem("app_fontSize") || "medium";
      const savedHighContrast = localStorage.getItem("app_highContrast") === "true";
      const savedLanguage = localStorage.getItem("app_language") || "en";
      
      applyTheme(savedTheme);
      applyFontSize(savedFontSize);
      applyHighContrast(savedHighContrast);
      applyLanguage(savedLanguage);
    }
  }, [isAuthenticated, user, isLoading]);

  // Listen for system theme changes when set to "system"
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const theme = user?.theme || localStorage.getItem("app_theme") || "system";
    
    const handleChange = () => {
      if (theme === "system") {
        const root = document.documentElement;
        root.classList.remove("light", "dark");
        if (mediaQuery.matches) {
          root.classList.add("dark");
        } else {
          root.classList.add("light");
        }
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [user?.theme]);

  const value: ThemeContextType = {
    applyTheme,
    applyFontSize,
    applyHighContrast,
    applyLanguage,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
