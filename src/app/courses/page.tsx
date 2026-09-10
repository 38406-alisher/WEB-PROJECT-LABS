import Link from "next/link";

export default async function CoursesPage() {
  const courses = [
    { id: "101", title: "React & Next.js 16 Basics" },
    { id: "102", title: "Advanced TypeScript & Patterns" },
  ];

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">Courses List</h1>
      <p className="text-gray-600 mb-6">Select a course to view details:</p>
      <ul className="space-y-3">
        {courses.map((course) => (
          <li key={course.id}>
            <Link
              href={`/courses/${course.id}`}
              className="text-blue-600 hover:underline text-lg font-medium"
            >
              {course.title} (ID: {course.id})
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Link href="/" className="text-gray-500 hover:underline">
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}