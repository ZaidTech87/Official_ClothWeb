// Single place for every configurable value of the website.
// All values come from Vite env variables (see .env.example) and are PUBLIC.

const env = import.meta.env;

const text = (value) => (typeof value === "string" ? value.trim() : "");

// Only http(s) links are accepted, so a bad env value can never become a javascript: URL.
const link = (value) => {
  const v = text(value);
  return /^https?:\/\//i.test(v) ? v : "";
};

export const site = {
  name: "ClothMarket",
  tagline: "Buy and sell clothes. Chat and call. All in one app.",

  // Direct APK link. Point this at your Cloudflare R2 public URL later (see README).
  apkUrl: link(env.VITE_APK_URL),
  apkVersion: text(env.VITE_APK_VERSION),

  supportEmail: text(env.VITE_SUPPORT_EMAIL),
  privacyUrl: link(env.VITE_PRIVACY_URL),
  termsUrl: link(env.VITE_TERMS_URL),
  deleteAccountUrl: link(env.VITE_DELETE_ACCOUNT_URL),

  // Reviews are stored in a Supabase table that anyone may read and add to (see supabase/reviews.sql).
  // Both values are PUBLIC by design (the anon / publishable key). Empty = the review form is disabled
  // and sample reviews are shown instead.
  supabaseUrl: link(env.VITE_SUPABASE_URL),
  supabaseAnonKey: text(env.VITE_SUPABASE_ANON_KEY),
};

export const hasApk = site.apkUrl !== "";
export const hasReviewsApi = site.supabaseUrl !== "" && site.supabaseAnonKey !== "";