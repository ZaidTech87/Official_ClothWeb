import { useState } from "react";
import { MessageSquarePlus, X } from "lucide-react";
import Container from "./ui/Container.jsx";
import Button from "./ui/Button.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import ReviewCard from "./ReviewCard.jsx";
import ReviewForm from "./ReviewForm.jsx";
import useReviews from "../hooks/useReviews.js";
import { testimonials as sampleReviews } from "../data/content.js";

const MIN_CARDS_PER_HALF = 8; // enough cards that the loop always covers wide screens
const SECONDS_PER_CARD = 7; // lower = faster

// Samples use the old {quote} shape; turn them into the card shape.
const samples = sampleReviews.map((item, index) => ({
  id: `sample-${index}`,
  name: item.name,
  role: item.role,
  rating: 5,
  message: item.quote,
  sample: true,
}));

export default function Testimonials() {
  const { status, items, reload } = useReviews();
  const [formOpen, setFormOpen] = useState(false);

  // Real reviews when the API is on; sample reviews (clearly tagged) only when it is not configured.
  const reviews = status === "disabled" ? samples : items;

  let row = reviews;
  while (row.length > 0 && row.length < MIN_CARDS_PER_HALF) {
    row = row.concat(reviews);
  }
  const loop = [...row, ...row]; // second half is the seamless repeat
  const duration = Math.max(row.length * SECONDS_PER_CARD, 20);

  return (
    <section id="reviews" className="bg-ink-50 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Reviews"
            title="Loved by our users"
            text="Real feedback from people using ClothMarket."
          />
          <Button
            as="button"
            type="button"
            size="lg"
            onClick={() => setFormOpen((open) => !open)}
            aria-expanded={formOpen}
            aria-controls="review-form"
            className="shrink-0 self-start sm:self-auto"
          >
            {formOpen ? (
              <>
                <X size={18} aria-hidden="true" />
                Close
              </>
            ) : (
              <>
                <MessageSquarePlus size={18} aria-hidden="true" />
                Leave a review
              </>
            )}
          </Button>
        </div>

        {formOpen && (
          <div id="review-form" className="relative mt-10">
            <ReviewForm onClose={() => setFormOpen(false)} onSubmitted={reload} />
          </div>
        )}
      </Container>

      {/* Reviews running right to left, like an ad ticker. Pauses on hover or keyboard focus. */}
      <div className="mt-12">
        {status === "loading" && (
          <p className="px-4 text-center text-sm text-ink-500">Loading reviews...</p>
        )}

        {status === "error" && (
          <p className="px-4 text-center text-sm text-ink-500">
            Reviews could not be loaded right now. Please try again later.
          </p>
        )}

        {status === "ready" && reviews.length === 0 && (
          <p className="px-4 text-center text-sm text-ink-500">
            No reviews yet. Be the first to leave one!
          </p>
        )}

        {reviews.length > 0 && (
          <div
            className="group relative overflow-hidden py-4 motion-reduce:overflow-x-auto"
            aria-label="User reviews"
          >
            <div
              className="flex w-max animate-marquee items-stretch group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused]"
              style={{ animationDuration: `${duration}s` }}
            >
              {loop.map((review, index) => (
                <div
                  key={`${review.id}-${index}`}
                  className="pr-5"
                  aria-hidden={index >= row.length ? "true" : undefined}
                >
                  <ReviewCard
                    name={review.name}
                    role={review.role}
                    rating={review.rating}
                    message={review.message}
                    sample={review.sample}
                  />
                </div>
              ))}
            </div>

            {/* Soft fade at both edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-ink-50 to-transparent sm:w-24" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-ink-50 to-transparent sm:w-24" />
          </div>
        )}
      </div>
    </section>
  );
}