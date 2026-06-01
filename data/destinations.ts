export interface Destination {
  slug: string;
  name: string;
  headline: string;
  subheadline: string;
  heroImage: string;
  bestFor: string[];
  faqs: {
    q: string;
    a: string;
  }[];
}

export const destinations: Destination[] = [
  {
    slug: "mathura-vrindavan",
    name: "Mathura-Vrindavan",
    headline: "Beautiful verified stays in Mathura–Vrindavan",
    subheadline: "Curated escapes for spiritual weekends, family trips, peaceful stays and temple-town experiences.",
    heroImage: "https://images.unsplash.com/photo-1627881024623-289b4b0458a2?q=80&w=2070&auto=format&fit=crop",
    bestFor: ["Spiritual Retreats", "Family Weekends", "Cultural Explorations"],
    faqs: [
      { q: "Are these properties close to the main temples?", a: "Most of our curated stays are located within a short drive to Banke Bihari and ISKCON temples, offering both accessibility and peace." },
      { q: "Is vegetarian food available?", a: "Yes, all our stays in Mathura-Vrindavan strictly offer pure vegetarian, sattvic food options." }
    ]
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    headline: "Verified Weekend Stays in Jaipur",
    subheadline: "Heritage havelis, modern villas, and royal retreats in the Pink City.",
    heroImage: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=2027&auto=format&fit=crop",
    bestFor: ["Couples", "Heritage Seekers", "Luxury Weekends"],
    faqs: [
      { q: "Do these stays have pools?", a: "Many of our Jaipur properties feature private or shared pools to escape the desert heat." }
    ]
  },
  {
    slug: "rishikesh",
    name: "Rishikesh",
    headline: "Peaceful escapes in Rishikesh",
    subheadline: "Yoga retreats, riverside camps, and quiet villas in the yoga capital.",
    heroImage: "https://images.unsplash.com/photo-1626301648057-79b88e040409?q=80&w=2070&auto=format&fit=crop",
    bestFor: ["Yoga Retreats", "Adventure Seekers", "Solo Travelers"],
    faqs: [
      { q: "Are wellness programs included?", a: "Some properties offer in-house yoga and meditation sessions. You can request these add-ons during booking." }
    ]
  }
];

export function getDestinationBySlug(slug: string) {
  return destinations.find((d) => d.slug === slug);
}
