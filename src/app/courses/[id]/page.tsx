import { notFound } from "next/navigation";
import { getCourse } from "@/lib/courses";
import { LikeButton } from "@/components/LikeButton";
import { EnrollForm } from "@/components/EnrollForm";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = await getCourse(id);

  if (!course) {
    notFound();
  }

  return (
    <main className="p-8 max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">{course.title}</h1>
      <p className="text-gray-600">{course.description}</p>
      <div className="flex items-center justify-between border-t pt-4">
        <span className="font-semibold">Credits: {course.credits}</span>
        <LikeButton courseId={course.id} initialLikes={course.likes} />
      </div>

      <div className="border-t pt-6">
        <h2 className="text-xl font-bold mb-4">Enroll in this course</h2>
        <EnrollForm courseId={course.id} />
      </div>
    </main>
  );
}