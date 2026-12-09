
import { projects } from "@/lib/projects";
import SearchableProjects from "./searchable-projects";

export default function Projects() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        My Projects
      </h1>

      <p className="mt-4 text-gray-600">
        Here are some of the projects I have worked on
        and explored as an Information Technology student.
      </p>

      <div className="mt-6">
        <SearchableProjects projects={projects} />
      </div>
    </main>
  );
}
