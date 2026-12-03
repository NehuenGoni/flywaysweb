export type Testimonial = {
  quote: string;
  author: string;
  detail: string;
  /** 1–5. Omitted falls back to a full 5-star display. */
  rating?: number;
  /** A video testimonial's URL — the client's document asks for text AND video. */
  videoUrl?: string;
};

/**
 * Guest testimonials supplied by the client (verbatim). These are not Google
 * reviews.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "This has been a fabulous trip!! Expectations were high but this was better than anything I ever expected. Food was fabulous, service was perfect — and let me tell you about the dove hunting — by far the best I have ever had. Tough to get outshot by a son and both sons-in-law, but the pleasure in watching them shoot exceeded my loss of pride. Thanks for a great stay.",
    author: "Cal Wells",
    detail: "Jackson, Mississippi",
  },
  {
    quote:
      "This was a surprise 40th B-day present for me! Also, a lifelong bucket list item! Juan and the team exceeded all expectations. We came for the dove hunting (which was unbelievable) but were blown away by the food and hospitality. We will be back!!",
    author: "Dallas Coon",
    detail: "Kerrville, Texas",
  },
  {
    quote:
      "Thank you for helping me check off a bucket list hunt, while also helping us to celebrate our 25th anniversary. Everyone made us feel so special, as the service & care was 1st class. Now, as I go back to reality, it is unlikely that anyone at home will greet me with a cool towel & an Old Fashioned, but I’ll always have the memories… until we return!",
    author: "Curt & Jennifer Joslin",
    detail: "Porter, Texas",
  },
];
