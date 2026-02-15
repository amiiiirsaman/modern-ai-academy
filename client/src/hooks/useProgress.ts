import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";

const getAuthHeaders = (): Record<string, string> => {
  const token = localStorage.getItem("auth_token");
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
};

/** Fetch overall progress stats */
export function useProgressStats() {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ["/api/progress/stats"],
    queryFn: async () => {
      const res = await fetch("/api/progress/stats", { headers: getAuthHeaders() });
      if (!res.ok) throw new Error("Failed to fetch progress stats");
      return res.json();
    },
    enabled: isAuthenticated,
    staleTime: 30_000,
  });
}

/** Fetch all user progress */
export function useAllProgress() {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ["/api/progress"],
    queryFn: async () => {
      const res = await fetch("/api/progress", { headers: getAuthHeaders() });
      if (!res.ok) throw new Error("Failed to fetch progress");
      return res.json();
    },
    enabled: isAuthenticated,
    staleTime: 30_000,
  });
}

/** Fetch track-specific progress */
export function useTrackProgress(track: string) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ["/api/progress/track", track],
    queryFn: async () => {
      const res = await fetch(`/api/progress/track/${track}`, { headers: getAuthHeaders() });
      if (!res.ok) throw new Error("Failed to fetch track progress");
      return res.json();
    },
    enabled: isAuthenticated && !!track,
    staleTime: 30_000,
  });
}

/** Fetch track summaries (modules + progress per track) */
export function useTrackSummaries() {
  return useQuery({
    queryKey: ["/api/modules/tracks/summary"],
    queryFn: async () => {
      const res = await fetch("/api/modules/tracks/summary", { headers: getAuthHeaders() });
      if (!res.ok) throw new Error("Failed to fetch track summaries");
      return res.json();
    },
    staleTime: 30_000,
  });
}

/** Mark a module as complete */
export function useMarkComplete() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ slug, timeSpentMinutes }: { slug: string; timeSpentMinutes?: number }) => {
      const res = await fetch("/api/progress/complete", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ slug, timeSpentMinutes }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to mark complete");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/progress"] });
      queryClient.invalidateQueries({ queryKey: ["/api/progress/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/progress/track"] });
      queryClient.invalidateQueries({ queryKey: ["/api/modules"] });
      queryClient.invalidateQueries({ queryKey: ["/api/modules/tracks/summary"] });
      queryClient.invalidateQueries({ queryKey: ["/api/certificates/eligibility"] });
    },
  });
}

/** Unmark a module as complete */
export function useUnmarkComplete() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ slug }: { slug: string }) => {
      const res = await fetch("/api/progress/uncomplete", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ slug }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to unmark complete");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/progress"] });
      queryClient.invalidateQueries({ queryKey: ["/api/progress/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/progress/track"] });
      queryClient.invalidateQueries({ queryKey: ["/api/modules"] });
      queryClient.invalidateQueries({ queryKey: ["/api/modules/tracks/summary"] });
      queryClient.invalidateQueries({ queryKey: ["/api/certificates/eligibility"] });
    },
  });
}

/** Submit an assessment */
export function useSubmitAssessment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      moduleId: string;
      assessmentType: string;
      answers: Record<string, string>;
      questions: Array<{ id: string; question: string; correctAnswer: string }>;
    }) => {
      const res = await fetch("/api/assessments/submit", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || "Failed to submit assessment");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/assessments"] });
    },
  });
}

/** Get assessment results */
export function useAssessmentResults() {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ["/api/assessments/results"],
    queryFn: async () => {
      const res = await fetch("/api/assessments/results", { headers: getAuthHeaders() });
      if (!res.ok) throw new Error("Failed to fetch assessment results");
      return res.json();
    },
    enabled: isAuthenticated,
    staleTime: 30_000,
  });
}

/** Get certificates */
export function useCertificates() {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ["/api/certificates"],
    queryFn: async () => {
      const res = await fetch("/api/certificates", { headers: getAuthHeaders() });
      if (!res.ok) throw new Error("Failed to fetch certificates");
      return res.json();
    },
    enabled: isAuthenticated,
    staleTime: 60_000,
  });
}

/** Get certificate eligibility */
export function useCertificateEligibility() {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ["/api/certificates/eligibility"],
    queryFn: async () => {
      const res = await fetch("/api/certificates/eligibility", { headers: getAuthHeaders() });
      if (!res.ok) throw new Error("Failed to fetch eligibility");
      return res.json();
    },
    enabled: isAuthenticated,
    staleTime: 30_000,
  });
}

/** Generate a certificate */
export function useGenerateCertificate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ track }: { track: string }) => {
      const res = await fetch("/api/certificates/generate", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ track }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to generate certificate");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/certificates"] });
      queryClient.invalidateQueries({ queryKey: ["/api/certificates/eligibility"] });
    },
  });
}
