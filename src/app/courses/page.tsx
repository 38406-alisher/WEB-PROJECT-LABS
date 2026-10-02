import Link from "next/link";
import { getCourses } from "@/lib/courses";
import { CourseCard } from "@/components/CourseCard";

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">
        Courses List
      </h1>
      <p className="text-slate-500 font-medium mb-8">
        Select a course to view details:
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}
      </div>

      <div className="mt-10">
        <Link href="/" className="font-bold text-amber-700 hover:text-amber-800 hover:underline">
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}