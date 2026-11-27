const API_URL =
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

type Enrollment = {
  id: number;
  studentId: number;
  courseId: string;
  enrolledAt: string;
};

type Course = {
  id: string;
  title: string;
  credits: number;
  level: string;
  likes: number;
};

export default async function MyCoursesRestPage({
  searchParams,
}: {
  searchParams: Promise<{ studentId?: string }>;
}) {
  const params = await searchParams;
  const studentId = Number(params.studentId ?? "2");

  const enrRes = await fetch(`${API_URL}/enrollments`, { cache: "no-store" });
  if (!enrRes.ok) {
    throw new Error(`REST HTTP error: ${enrRes.status}`);
  }
  const allEnrollments: Enrollment[] = await enrRes.json();
  const enrollments = allEnrollments.filter((e) => e.studentId === studentId);

  const courses: Course[] = await Promise.all(
    enrollments.map(async (enr) => {
      const courseRes = await fetch(`${API_URL}/courses/${enr.courseId}`, {
        cache: "no-store",
      });
      if (!courseRes.ok) {
        throw new Error(`REST HTTP error: ${courseRes.status}`);
      }
      return courseRes.json();
    })
  );

  return (
    <main className="max-w-3xl mx-auto p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Студент #{studentId} (REST)</h1>
        <p className="text-sm text-gray-500">
          Загружено через {1 + courses.length} REST-запросов
        </p>
      </div>

      <h2 className="text-lg font-semibold">
        Записанные курсы ({courses.length})
      </h2>

      <ul className="space-y-3">
        {courses.map((course) => (
          <li
            key={course.id}
            className="border rounded-lg p-4 flex items-center justify-between"
          >
            <div>
              <div className="font-medium">{course.title}</div>
              <div className="text-sm text-gray-500">
                Уровень: {course.level} · Кредиты: {course.credits}
              </div>
            </div>
            <span className="text-sm font-semibold">♥ {course.likes}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}