export interface Testimonial {
  id: number;
  name: string;
  company: string;
  designation: string;
  review: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Rajesh Kumar",
    company: "Kumar Enterprises",
    designation: "Managing Director",
    review: "Seema IT Solutions delivered our ERP system on time and within budget. The inventory and invoicing modules have transformed how we run daily operations. Their team was responsive throughout the entire project.",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya Singh",
    company: "Singh Retail Store",
    designation: "Owner",
    review: "The desktop inventory application they built is exactly what we needed — simple, fast, and it works offline. No more manual stock counting. Very happy with the result and the support.",
    rating: 5,
  },
  {
    id: 3,
    name: "Amit Verma",
    company: "Verma Trading Co.",
    designation: "CEO",
    review: "Professional team, clean code, and great communication. They understood our business requirements quickly and built a solution that actually fits our workflow. Would definitely work with them again.",
    rating: 5,
  },
];
