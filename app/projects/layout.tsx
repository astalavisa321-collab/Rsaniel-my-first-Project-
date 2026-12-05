
export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <header className="border-b p-4">
        <h2 className="text-xl font-semibold">
          Russell Saniel | Project Showcase
        </h2>
        <p className="mt-1 text-sm text-gray-600">
          Exploring technology through practical projects.
        </p>
      </header>

      {children}
    </section>
  );
}
