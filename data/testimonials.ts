export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  location: string;
}

export const testimonials: Testimonial[] = [
  { id: "1", name: "Anjali M.", location: "Stayed in Vrindavan", quote: "“The place looked exactly like the photos. Finally found a clean and peaceful stay near the temple.”" },
  { id: "2", name: "Rahul & Priya", location: "Stayed in Jaipur", quote: "“Perfect for our anniversary weekend. The private dinner experience was unforgettable.”" },
  { id: "3", name: "Sneha T.", location: "Stayed in Rishikesh", quote: "“The vibe, support and experience were all worth it. The concierge team was extremely helpful.”" },
  { id: "4", name: "Karan V.", location: "Stayed in Manali", quote: "“Stunning property. We loved the attention to detail, the warm hospitality, and the cinematic views.”" }
];
