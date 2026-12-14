import { useState } from "react";
import { Check, Loader2, Star } from "lucide-react";
import Button from "./ui/Button.jsx";
import Reveal from "./ui/Reveal.jsx";
import { hasReviewsApi } from "../config/site.js";
import { submitReview } from "../services/reviewsApi.js";

const MESSAGE_MAX = 500;
const emptyValues = { name: "", year: "", course: "", rating: 0, message: "", website: "" };

const fieldClass =
  "w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 placeholder:text-ink-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100";

function validate(values) {
  const name = values.name.trim();
  const message = values.message.trim();
  if (name.length < 2) return "Please enter your name.";
  if (message.length < 10) return "Please write at least 10 characters in your review.";
  if (message.length > MESSAGE_MAX) return `Your review can be at most ${MESSAGE_MAX} characters.`;
  return "";
}

function errorText(error) {
  switch (error?.message) {
    case "timeout":
      return "The server is waking up and took too long. Please try again in a minute.";
    case "rate_limited":
      return "Too many reviews from this device. Please try again later.";
    case "invalid":
      return "The server did not accept this review. Please check the fields and try again.";
    case "network":
      return "Could not reach the server. Check your internet connection and try again.";
    default:
      return "Something went wrong. Please try again.";
  }
}

export default function ReviewForm({ onClose, onSubmitted }) {
  const [values, setValues] = useState(emptyValues);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [error, setError] = useState("");

  const set = (field) => (event) => setValues((v) => ({ ...v, [field]: event.target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending" || !hasReviewsApi) return;

    const problem = validate(values);
    if (problem) {
      setStatus("error");
      setError(problem);
      return;
    }

    // Hidden "website" field: real people never fill it, simple bots do. Pretend it worked.
    if (values.website) {
      setStatus("success");
      return;
    }

    setStatus("sending");
    setError("");

    try {
      await submitReview({
        name: values.name.trim(),
        year: values.year.trim(),
        course: values.course.trim(),
        rating: values.rating || null,
        message: values.message.trim(),
      });
      setValues(emptyValues);
      setStatus("success");
      if (onSubmitted) onSubmitted();
    } catch (err) {
      setStatus("error");
      setError(errorText(err));
    }
  }

  if (status === "success") {
    return (
      <Reveal>
        <div className="rounded-3xl border border-ink-200 bg-white p-8 text-center shadow-soft sm:p-12">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <Check size={28} aria-hidden="true" />
          </span>
          <h3 className="mt-5 text-2xl font-bold">Thank you!</h3>
          <p className="mx-auto mt-2 max-w-md text-ink-500">
            Your review has been posted. It will show up in the list below in a moment.
          </p>
          <Button as="button" type="button" variant="dark" className="mt-6" onClick={onClose}>
            Close
          </Button>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="relative rounded-3xl border border-ink-200 bg-white p-6 shadow-soft sm:p-8"
        aria-label="Leave a review"
      >
        {!hasReviewsApi && (
          <p className="mb-5 rounded-2xl bg-brand-50 px-4 py-3 text-sm text-brand-700">
            Reviews are not open yet. Please check back soon.
          </p>
        )}

        <div className="grid gap-5 md:grid-cols-3">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink-800">Name</span>
            <input
              type="text"
              value={values.name}
              onChange={set("name")}
              maxLength={60}
              autoComplete="name"
              placeholder="Your name"
              className={fieldClass}
              required
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink-800">
              State <span className="font-normal text-ink-400">(optional)</span>
            </span>
            <input
              type="text"
              value={values.State}
              onChange={set("State")}
              maxLength={30}
              placeholder="e.g. Uttar Pradesh, Maharashtra"
              className={fieldClass}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink-800">
              Pincode <span className="font-normal text-ink-400">(optional)</span>
            </span>
            <input
              type="text"
              value={values.pincode}
              onChange={set("pincode")}
              maxLength={30}
              placeholder="e.g. 110001, 400001"
              className={fieldClass}
            />
          </label>
        </div>

        <fieldset className="mt-5">
          <legend className="mb-2 text-sm font-semibold text-ink-800">
            Rating <span className="font-normal text-ink-400">(optional)</span>
          </legend>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => {
              const active = star <= values.rating;
              return (
                <button
                  key={star}
                  type="button"
                  onClick={() => setValues((v) => ({ ...v, rating: v.rating === star ? 0 : star }))}
                  aria-label={`${star} star${star > 1 ? "s" : ""}`}
                  aria-pressed={values.rating === star}
                  className="rounded-lg p-1 transition-transform hover:scale-110"
                >
                  <Star
                    size={30}
                    fill={active ? "currentColor" : "none"}
                    className={active ? "text-brand-500" : "text-ink-200"}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </fieldset>

        <label className="mt-5 block">
          <span className="mb-2 block text-sm font-semibold text-ink-800">Your review</span>
          <textarea
            value={values.message}
            onChange={set("message")}
            maxLength={MESSAGE_MAX}
            rows={4}
            placeholder="How has ClothMarket helped you?"
            className={`${fieldClass} resize-y`}
            required
          />
          <span className="mt-1 block text-right text-xs text-ink-400">
            {values.message.length}/{MESSAGE_MAX}
          </span>
        </label>

        {/* Honeypot: hidden from people and screen readers */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label>
            Website
            <input type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
          </label>
        </div>

        {status === "error" && error && (
          <p role="alert" className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button
            as="button"
            type="submit"
            size="lg"
            disabled={status === "sending" || !hasReviewsApi}
            className="disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "sending" ? (
              <>
                <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              "Submit review"
            )}
          </Button>
          <p className="text-xs text-ink-500">Your name and review are shown publicly right away.</p>
        </div>
      </form>
    </Reveal>
  );
}