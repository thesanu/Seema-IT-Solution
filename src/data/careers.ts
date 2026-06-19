export interface Job {
  id: string;
  title: string;
  type: "Full-time" | "Part-time" | "Internship" | "Contract";
  location: string;
  experience: string;
  skills: string[];
  description: string;
}

export const JOBS: Job[] = [
  {
    id: "fe-dev-001",
    title: "Frontend Developer",
    type: "Full-time",
    location: "Muzaffarpur, Bihar (On-site / Remote)",
    experience: "0–2 Years",
    skills: ["React", "Next.js", "Tailwind CSS", "JavaScript / TypeScript"],
    description: "Build modern, responsive web interfaces for our clients. You'll work closely with our design and backend teams to deliver high-quality web applications.",
  },
  {
    id: "dotnet-dev-001",
    title: ".NET / Windows Forms Developer",
    type: "Full-time",
    location: "Muzaffarpur, Bihar (On-site)",
    experience: "1–3 Years",
    skills: ["C#", ".NET", "Windows Forms", "SQL Server", "ERP Systems"],
    description: "Develop and maintain desktop ERP and business management applications. Experience with database design and business workflows is a plus.",
  },
  {
    id: "dm-exec-001",
    title: "Digital Marketing Executive",
    type: "Full-time",
    location: "Muzaffarpur, Bihar (On-site / Remote)",
    experience: "0–2 Years",
    skills: ["SEO", "Google Ads", "Social Media", "Content Writing", "Analytics"],
    description: "Help our clients grow their online presence through SEO, paid advertising, and social media campaigns. Analytical mindset required.",
  },
];
