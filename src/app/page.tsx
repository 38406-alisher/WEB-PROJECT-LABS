import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Lab 1: Next.js 16 & React 19</h1>
      <div className="mt-4 flex gap-4">
        <Link href="/courses" className="text-blue-600 underline">Go to Courses</Link>
        <Link href="/about" className="text-blue-600 underline">About</Link>
      </div>
    </main>
  );
}

