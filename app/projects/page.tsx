
import Link from "next/link";
import { projects } from "@/lib/projects";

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

      <div className="mt-6 space-y-6">
        {projects.map((project) => (
          <div
            key={project.slug}
            className="border rounded-lg p-4"
          >
            <Link
              href={`/projects/${project.slug}`}
              className="text-xl font-semibold underline"
            >
              {project.name}
            </Link>

            <p className="mt-2 text-gray-600">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
