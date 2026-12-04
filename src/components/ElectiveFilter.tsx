"use client";

import { useState } from "react";
import useSWR from "swr";
import type { Course } from "@/lib/courses";

const API = process.env.NEXT_PUBLIC_API_URL;

async function fetcher(url: string): Promise<Course[]> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export function ElectiveFilter() {
  const [onlyElective, setOnlyElective] = useState(false);
  const query = onlyElective ? "?is_elective=true" : "";
  const { data, error, isLoading } = useSWR(`${API}/courses${query}`, fetcher);

  return (
    <div className="space-y-4">
      <label className="flex items-center gap-2 cursor-pointer font-medium">
        <input
          type="checkbox"
          checked={onlyElective}
          onChange={(e) => setOnlyElective(e.target.checked)}
          className="rounded border-slate-300"
        />
        Electives only
      </label>

      {error && <p className="text-red-500">Failed to load courses</p>}
      {isLoading && <p className="text-slate-500">Loading…</p>}
      {data && (
        <ul className="list-disc pl-6 space-y-2">
          {data.map((c) => (
            <li key={c.id} className="text-slate-800">
              <span className="font-bold">{c.title}</span> — {c.credits} cr.
              {c.isElective && <span className="text-amber-600 font-semibold"> · elective</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}