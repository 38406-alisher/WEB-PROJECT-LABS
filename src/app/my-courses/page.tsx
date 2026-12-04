import { graphqlRequest } from "@/lib/graphql";

type MyCoursesData = {
  student: {
    id: string;
    name: string;
    email: string;
    enrollments: {
      id: string;
      enrolledAt: string;
      course: {
        id: string;
        title: string;
        credits: number;
        level: string;
        likes: number;
      };
    }[];
  } | null;
};

const MY_COURSES_QUERY = `
  query MyCourses($id: ID!) {
    student(id: $id) {
      id
      name
      email
      enrollments {
        id
        enrolledAt
        course {
          id
          title
          credits
          level
          likes
        }
      }
    }
  }
`;

export default async function MyCoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ studentId?: string }>;
}) {
  const params = await searchParams;
  const studentId = params.studentId ?? "2";
  const data = await graphqlRequest<MyCoursesData>(MY_COURSES_QUERY, {
    id: studentId,
  });

  if (!data.student) {
    return <main className="p-8">Студент #{studentId} не найден.</main>;
  }

  return (
    <main className="max-w-3xl mx-auto p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{data.student.name}</h1>
        <p className="text-sm text-gray-500">{data.student.email}</p>
      </div>

      <h2 className="text-lg font-semibold">
        Записанные курсы ({data.student.enrollments.length})
      </h2>

      <ul className="space-y-3">
        {data.student.enrollments.map((enr) => (
          <li
            key={enr.id}
            className="border rounded-lg p-4 flex items-center justify-between"
          >
            <div>
              <div className="font-medium">{enr.course.title}</div>
              <div className="text-sm text-gray-500">
                Уровень: {enr.course.level} · Кредиты: {enr.course.credits}
              </div>
            </div>
            <span className="text-sm font-semibold">♥ {enr.course.likes}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}