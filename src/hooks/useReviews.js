import { useCallback, useEffect, useRef, useState } from "react";
import { hasReviewsApi } from "../config/site.js";
import { fetchReviews } from "../services/reviewsApi.js";

// status: "disabled" (not configured) | "loading" | "ready" | "error"
// reload(): quietly fetches the list again (used right after someone posts a review).
export default function useReviews() {
  const [state, setState] = useState({
    status: hasReviewsApi ? "loading" : "disabled",
    items: [],
  });
  const mounted = useRef(true);

  const load = useCallback(async (silent) => {
    try {
      const items = await fetchReviews();
      if (mounted.current) setState({ status: "ready", items });
    } catch (_) {
      if (mounted.current && !silent) setState({ status: "error", items: [] });
    }
  }, []);

  useEffect(() => {
    mounted.current = true;
    if (hasReviewsApi) load(false);
    return () => {
      mounted.current = false;
    };
  }, [load]);

  const reload = useCallback(() => {
    if (hasReviewsApi) load(true);
  }, [load]);

  return { ...state, reload };
}