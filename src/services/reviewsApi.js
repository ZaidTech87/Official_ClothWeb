import { site } from "../config/site.js";

const LIST_TIMEOUT_MS = 15000;
const SUBMIT_TIMEOUT_MS = 30000;
const LIST_LIMIT = 40; // newest reviews shown in the ticker

const endpoint = () => `${site.supabaseUrl.replace(/\/+$/, "")}/rest/v1/reviews`;

// Supabase accepts the public key in "apikey". Older JWT-style keys (start with "eyJ") also go in Authorization.
function headers(extra = {}) {
  const key = site.supabaseAnonKey;
  const base = { apikey: key, Accept: "application/json", ...extra };
  if (key.startsWith("eyJ")) {
    base.Authorization = `Bearer ${key}`;
  }
  return base;
}

async function request(url, options, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error("timeout");
    }
    throw new Error("network");
  } finally {
    clearTimeout(timer);
  }
}

const clip = (value, max) => String(value ?? "").trim().slice(0, max);

// Turns a database row into what the cards need. Anything unusable is dropped.
function normalize(item, index) {
  if (!item || typeof item !== "object") return null;

  const message = clip(item.message, 600);
  const name = clip(item.name, 60);
  if (!message || !name) return null;

  const role = [clip(item.year, 30), clip(item.course, 30)].filter(Boolean).join(" · ");
  const rating = Math.round(Number(item.rating));

  return {
    id: item.id ?? `review-${index}`,
    name,
    role,
    rating: rating >= 1 && rating <= 5 ? rating : 0,
    message,
  };
}

// Newest reviews first.
export async function fetchReviews() {
  const query = `?select=id,name,year,course,rating,message&order=created_at.desc&limit=${LIST_LIMIT}`;
  const res = await request(endpoint() + query, { headers: headers() }, LIST_TIMEOUT_MS);
  if (!res.ok) throw new Error("load_failed");

  const data = await res.json();
  return (Array.isArray(data) ? data : []).map(normalize).filter(Boolean);
}

// Adds one review. The database enforces the length limits and the flood guard.
export async function submitReview(payload) {
  const res = await request(
    endpoint(),
    {
      method: "POST",
      headers: headers({ "Content-Type": "application/json", Prefer: "return=minimal" }),
      body: JSON.stringify(payload),
    },
    SUBMIT_TIMEOUT_MS
  );

  if (res.ok) return;
  if (res.status === 429) throw new Error("rate_limited");

  let detail = "";
  try {
    const body = await res.json();
    detail = String(body?.message ?? "");
  } catch (_) {
    // body was not JSON
  }

  if (/too many reviews/i.test(detail)) throw new Error("rate_limited");
  if (res.status === 400 || res.status === 422) throw new Error("invalid");
  throw new Error("submit_failed");
}