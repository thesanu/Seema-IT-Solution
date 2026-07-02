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
    name: "Ravi Ranjan Kumar",
    company: "Rajan and Ranjan Enterprises",
    designation: "Managing Director",
    review: "Seema IT Solutions built us a desktop ERP solution that finally brought our inventory, billing, and reporting onto one system. It runs fast, works reliably every day, and their team took the time to understand exactly how we operate before writing a single line of code.",
    rating: 5,
  },
  {
    id: 2,
    name: "Nitin Kotadiya",
    company: "Krishva International",
    designation: "Director",
    review: "We needed a corporate website that reflected the scale of our export business, and Seema IT Solutions delivered exactly that. Clean design, fast performance, and they were quick to iterate on every round of feedback until it was right.",
    rating: 5,
  },
  {
    id: 3,
    name: "Lakshya Family",
    company: "Lakshya Family NGO",
    designation: "Muzaffarpur Chapter",
    review: "Seema IT Solutions has been a dependable technology partner for our team — always approachable, quick to respond, and genuinely invested in helping an organisation like ours make the most of limited resources.",
    rating: 5,
  },
];
