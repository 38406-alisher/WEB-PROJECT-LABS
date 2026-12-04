import { ElectiveFilter } from "@/components/ElectiveFilter";

export default function FilterPage() {
  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-extrabold mb-6">Course filter</h1>
      <ElectiveFilter />
    </main>
  );
}
