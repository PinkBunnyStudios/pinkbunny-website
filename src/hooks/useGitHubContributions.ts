import { useEffect, useState } from "react";
import type { ContributionCell } from "../data/team";

interface GitHubContributionsApiDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  weekday: number;
}

interface GitHubContributionsApiData {
  username: string;
  total_contributions: number;
  days: GitHubContributionsApiDay[];
  stale: boolean;
  cached: boolean;
}

interface GitHubContributionsApiEnvelope {
  code: number;
  success: boolean;
  data: GitHubContributionsApiData | null;
  message: string;
}

export interface UseGitHubContributionsResult {
  days: ContributionCell[];
  totalContributions: number | null;
  isLoading: boolean;
  hasError: boolean;
}

/**
 * Fetches live GitHub contribution calendar data from pinkbunny-api for a
 * team member's username, falling back gracefully to provided seed data when
 * no username is configured or when the API is unavailable.
 */
export function useGitHubContributions(
  githubUsername: string | undefined,
  fallbackContributions: ContributionCell[],
): UseGitHubContributionsResult {
  const [days, setDays] = useState<ContributionCell[]>(fallbackContributions);
  const [totalContributions, setTotalContributions] = useState<number | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState<boolean>(Boolean(githubUsername));
  const [hasError, setHasError] = useState<boolean>(false);

  const apiBase = (import.meta.env.VITE_API_URL || "/api").replace(/\/+$/, "");

  useEffect(() => {
    setDays(fallbackContributions);
    setTotalContributions(null);
    setHasError(false);

    if (!githubUsername) {
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    let active = true;
    setIsLoading(true);

    const url = `${apiBase}/v0/github/contributions/${encodeURIComponent(
      githubUsername,
    )}`;

    fetch(url, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const contentType = res.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
          throw new Error("Unexpected non-JSON response");
        }
        const payload = (await res.json()) as GitHubContributionsApiEnvelope;
        if (!active) return;
        const apiData = payload.data;
        if (!payload.success || !apiData || !Array.isArray(apiData.days)) {
          throw new Error("Invalid contributions payload");
        }
        setDays(
          apiData.days.map((day) => ({
            date: day.date,
            count: day.count,
            level: day.level,
          })),
        );
        setTotalContributions(apiData.total_contributions);
        setHasError(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setHasError(true);
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [apiBase, fallbackContributions, githubUsername]);

  return { days, totalContributions, isLoading, hasError };
}
