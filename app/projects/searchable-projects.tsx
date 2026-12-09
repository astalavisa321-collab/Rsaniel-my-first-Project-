"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function SearchableProjects({
  projects,
}: {
  projects: Project[];
}) {
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="w-full rounded border p-3"
      />

      <div className="mt-6 space-y-6">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div
              key={project.slug}
              className="rounded-lg border p-4"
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
          ))
        ) : (
          <p className="mt-4 text-gray-600">
            No projects found.
          </p>
        )}
      </div>
    </section>
  );
}
