export const collections = [
  {
    slug: "romantic-escapes",
    name: "Romantic Escapes",
    headline: "Intimate getaways for two",
    subheadline: "Curated private villas, cozy cabins, and hidden gems perfect for couples.",
    heroImage: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop",
    moods: ["Romantic", "Cozy", "Private"]
  },
  {
    slug: "pool-villas",
    name: "Pool Villas",
    headline: "Stays with stunning private pools",
    subheadline: "Dive into luxury with our handpicked villas featuring pristine swimming pools.",
    heroImage: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=2070&auto=format&fit=crop",
    moods: ["Luxury", "Party", "Relaxing"]
  },
  {
    slug: "spiritual-retreats",
    name: "Spiritual Retreats",
    headline: "Find your peace",
    subheadline: "Quiet, soul-soothing properties near sacred sites and nature.",
    heroImage: "https://images.unsplash.com/photo-1605332152862-2bd338144b20?q=80&w=2072&auto=format&fit=crop",
    moods: ["Spiritual", "Quiet", "Nature"]
  }
];

export function getCollectionBySlug(slug: string) {
  return collections.find((c) => c.slug === slug);
}
