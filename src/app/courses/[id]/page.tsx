import { LikeButton } from "@/components/LikeButton";

export async function generateStaticParams() {
  return [{ id: "101" }, { id: "102" }];
}

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function CourseDetailPage({ params }: PageProps) {
  const { id } = await params; // Обязательный await в Next.js 16

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Course Details: {id}</h1>
      <p className="mt-2 text-gray-600">This is a dynamic route with static generation.</p>
      <div className="mt-4">
        <LikeButton initialLikes={10} />
      </div>
    </main>
  );
}