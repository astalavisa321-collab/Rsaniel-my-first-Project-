
export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "campus-event-management-system",
    name: "Campus Event Management System",
    description:
      "A web-based platform designed to organize campus events, manage registrations, track participants, and provide students with information about upcoming university activities.",
  },
  {
    slug: "barangay-service-request-portal",
    name: "Barangay Service Request Portal",
    description:
      "A digital service portal that allows residents to submit requests, monitor application status, and access essential barangay services through an organized online system.",
  },
  {
    slug: "personal-budget-tracker",
    name: "Personal Budget Tracker",
    description:
      "A personal finance application designed to record income and expenses, categorize transactions, and help users monitor their spending habits and monthly budgets.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
