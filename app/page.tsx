
import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        Hello, my name is Russell Saniel
      </h1>

      <p className="mt-4 text-gray-600">
        Welcome to my personal website. I am an
        Information Technology student interested
        in programming, web development, and
        building useful digital applications.
      </p>

      <p className="mt-4 text-gray-600">
        This website showcases my background,
        interests, and projects as I continue
        developing my technical skills.
      </p>

      <Link
        href="/projects"
        className="mt-6 inline-block underline"
      >
        Explore my projects
      </Link>
    </main>
  );
}
