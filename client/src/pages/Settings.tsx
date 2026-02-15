import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useToast } from "@/hooks/use-toast";
import { 
  Settings as SettingsIcon, Palette, Type, Eye, Globe, 
  Save, Loader2, Sun, Moon, Monitor, BookOpen, Check
} from "lucide-react";

const TRACKS = [
  { id: "genai", label: "Generative AI", color: "from-purple-500 to-pink-500" },
  { id: "agentic", label: "Agentic AI", color: "from-blue-500 to-cyan-500" },
  { id: "ml", label: "Machine Learning", color: "from-green-500 to-emerald-500" },
  { id: "executive", label: "Executive Leadership", color: "from-amber-500 to-orange-500" },
];

const LEVELS = [
  { id: "100", label: "Level 100", title: "Foundational", description: "New to AI concepts, building awareness and literacy" },
  { id: "200", label: "Level 200", title: "Intermediate", description: "Applying AI tools, prompt engineering, and copilots" },
  { id: "300", label: "Level 300", title: "Advanced", description: "Building AI applications with APIs and low-code tools" },
  { id: "400", label: "Level 400", title: "Expert", description: "Training models, deep learning, and ML engineering" },
  { id: "500", label: "Level 500", title: "Specialist", description: "MLOps, AI architecture, R&D, and cybersecurity" },
];

export default function Settings() {
  const { t, i18n } = useTranslation();
  const { user, updateUser, isAuthenticated } = useAuth();
  const { applyTheme, applyFontSize, applyHighContrast, applyLanguage } = useTheme();
  const { toast } = useToast();

  const [theme, setTheme] = useState(user?.theme || "system");
  const [fontSize, setFontSize] = useState(user?.fontSize || "medium");
  const [highContrast, setHighContrast] = useState(user?.highContrast || false);
  const [language, setLanguage] = useState(user?.language || "en");
  const [selectedTracks, setSelectedTracks] = useState<string[]>(user?.selectedTracks || ["genai", "agentic", "ml", "executive"]);
  const [level, setLevel] = useState(user?.level || "beginner");
  const [saving, setSaving] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  // Track original values for revert on leave
  const originalValues = useRef({
    theme: user?.theme || "system",
    fontSize: user?.fontSize || "medium",
    highContrast: user?.highContrast || false,
    language: user?.language || "en",
  });

  // Track if user has saved
  const hasSaved = useRef(false);

  // Sync state with user when it loads
  useEffect(() => {
    if (user) {
      setTheme(user.theme || "system");
      setFontSize(user.fontSize || "medium");
      setHighContrast(user.highContrast || false);
      setLanguage(user.language || "en");
      setSelectedTracks(user.selectedTracks?.length ? user.selectedTracks : ["genai", "agentic", "ml", "executive"]);
      setLevel(user.level || "beginner");
      
      // Update original values
      originalValues.current = {
        theme: user.theme || "system",
        fontSize: user.fontSize || "medium",
        highContrast: user.highContrast || false,
        language: user.language || "en",
      };
    }
  }, [user]);

  // Live preview: apply changes immediately when user selects new options
  useEffect(() => {
    if (!user) return;
    
    const hasChanged = 
      theme !== originalValues.current.theme ||
      fontSize !== originalValues.current.fontSize ||
      highContrast !== originalValues.current.highContrast ||
      language !== originalValues.current.language;
    
    setIsPreviewMode(hasChanged && !hasSaved.current);
    
    // Apply changes immediately for preview
    applyTheme(theme);
    applyFontSize(fontSize);
    applyHighContrast(highContrast);
    
    // Apply language change
    if (language !== i18n.language) {
      i18n.changeLanguage(language);
      applyLanguage(language);
      
      // Handle RTL for Arabic
      const isRtl = language === "ar";
      document.documentElement.dir = isRtl ? "rtl" : "ltr";
    }
  }, [theme, fontSize, highContrast, language, user]);

  // Revert changes on unmount if not saved
  useEffect(() => {
    return () => {
      if (!hasSaved.current && user) {
        // Revert to original values
        applyTheme(originalValues.current.theme);
        applyFontSize(originalValues.current.fontSize);
        applyHighContrast(originalValues.current.highContrast);
        
        if (originalValues.current.language !== i18n.language) {
          i18n.changeLanguage(originalValues.current.language);
          applyLanguage(originalValues.current.language);
          const isRtl = originalValues.current.language === "ar";
          document.documentElement.dir = isRtl ? "rtl" : "ltr";
        }
      }
    };
  }, []);

  if (!isAuthenticated || !user) {
    return (
      <PageLayout hideSidebar>
        <ContentPage title="Settings" subtitle="Please log in to manage settings." badge="Settings">
          <div className="text-center py-20 text-muted-foreground">
            <SettingsIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>You need to be logged in to view this page.</p>
          </div>
        </ContentPage>
      </PageLayout>
    );
  }

  const toggleTrack = (trackId: string) => {
    setSelectedTracks((prev) =>
      prev.includes(trackId) ? prev.filter((t) => t !== trackId) : [...prev, trackId]
    );
  };

  const handleSave = async () => {
    setSaving(true);
    hasSaved.current = true;
    try {
      // Ensure at least one track is selected
      const tracksToSave = selectedTracks.length > 0 ? selectedTracks : ["genai", "agentic", "ml", "executive"];
      
      await updateUser({ theme, fontSize, highContrast, language, selectedTracks: tracksToSave, level });

      // Update original values after successful save
      originalValues.current = { theme, fontSize, highContrast, language };
      setIsPreviewMode(false);

      toast({ title: t("settings.settingsSaved"), description: t("settings.settingsSavedDesc") });
    } catch (error: any) {
      toast({ title: t("common.error"), description: error.message, variant: "destructive" });
      hasSaved.current = false;
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageLayout hideSidebar>
      <ContentPage
        title={t("settings.title")}
        subtitle={t("settings.subtitle")}
        badge={t("nav.settings")}
        breadcrumbs={[
          { label: t("nav.home"), href: "/home" },
          { label: t("nav.dashboard"), href: "/dashboard" },
          { label: t("nav.settings") }
        ]}
      >
        <div className="space-y-6">
          {/* Learning Preferences */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Learning Preferences
              </CardTitle>
              <CardDescription>Choose your learning tracks and experience level</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-sm font-medium mb-3 block">Learning Tracks</Label>
                <div className="grid grid-cols-2 gap-3">
                  {TRACKS.map((track) => {
                    const isSelected = selectedTracks.includes(track.id);
                    return (
                      <button
                        key={track.id}
                        onClick={() => toggleTrack(track.id)}
                        className={`relative p-4 rounded-lg border-2 text-left transition-all ${
                          isSelected
                            ? "border-primary bg-primary/5"
                            : "border-muted hover:border-muted-foreground/30"
                        }`}
                      >
                        <div className={`w-8 h-1 rounded bg-gradient-to-r ${track.color} mb-2`} />
                        <span className="text-sm font-medium">{track.label}</span>
                        {isSelected && (
                          <Check className="absolute top-3 right-3 w-4 h-4 text-primary" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium mb-3 block">Experience Level</Label>
                <p className="text-xs text-muted-foreground mb-3">Content will be filtered based on your level. Higher levels include all content from lower levels.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {LEVELS.map((lvl) => (
                    <button
                      key={lvl.id}
                      onClick={() => setLevel(lvl.id)}
                      className={`p-5 rounded-xl border-2 text-left transition-all min-h-[120px] ${
                        level === lvl.id
                          ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                          : "border-muted hover:border-muted-foreground/30"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm font-bold text-primary">{lvl.label}</div>
                        {level === lvl.id && <Check className="w-5 h-5 text-primary" />}
                      </div>
                      <div className="text-base font-semibold mb-2">{lvl.title}</div>
                      <div className="text-sm text-muted-foreground leading-relaxed">{lvl.description}</div>
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Appearance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Appearance
              </CardTitle>
              <CardDescription>Customize the look and feel</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-sm font-medium mb-3 block">Theme</Label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "light", label: "Light", icon: Sun },
                    { id: "dark", label: "Dark", icon: Moon },
                    { id: "system", label: "System", icon: Monitor },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all ${
                        theme === t.id
                          ? "border-primary bg-primary/5"
                          : "border-muted hover:border-muted-foreground/30"
                      }`}
                    >
                      <t.icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium mb-3 block">Font Size</Label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "small", label: "Small", sample: "Aa", size: "text-xs" },
                    { id: "medium", label: "Medium", sample: "Aa", size: "text-sm" },
                    { id: "large", label: "Large", sample: "Aa", size: "text-lg" },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFontSize(f.id)}
                      className={`p-3 rounded-lg border-2 text-center transition-all ${
                        fontSize === f.id
                          ? "border-primary bg-primary/5"
                          : "border-muted hover:border-muted-foreground/30"
                      }`}
                    >
                      <div className={`${f.size} font-bold mb-1`}>{f.sample}</div>
                      <div className="text-xs text-muted-foreground">{f.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Accessibility */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Accessibility
              </CardTitle>
              <CardDescription>Improve readability and visibility</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div>
                  <Label className="text-sm font-medium">High Contrast Mode</Label>
                  <p className="text-xs text-muted-foreground mt-1">Increase contrast for better visibility</p>
                </div>
                <button
                  onClick={() => setHighContrast(!highContrast)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    highContrast ? "bg-primary" : "bg-muted-foreground/20"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      highContrast ? "translate-x-6" : ""
                    }`}
                  />
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Language */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Language
              </CardTitle>
              <CardDescription>Choose your interface language</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "en", label: "English", flag: "🇺🇸" },
                  { id: "es", label: "Español", flag: "🇪🇸" },
                  { id: "fr", label: "Français", flag: "🇫🇷" },
                  { id: "de", label: "Deutsch", flag: "🇩🇪" },
                  { id: "ar", label: "العربية", flag: "🇸🇦" },
                ].map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => setLanguage(lang.id)}
                    className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                      language === lang.id
                        ? "border-primary bg-primary/5"
                        : "border-muted hover:border-muted-foreground/30"
                    }`}
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <span className="text-sm font-medium">{lang.label}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <Button 
            onClick={handleSave} 
            disabled={saving} 
            className={`w-full ${isPreviewMode ? 'bg-amber-600 hover:bg-amber-700' : ''}`} 
            size="lg"
          >
            {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            {saving ? t("settings.saving") : isPreviewMode ? t("settings.saveChanges") : t("settings.saveSettings")}
          </Button>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
