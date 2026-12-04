"use client";

import { useState, type FormEvent } from "react";
import type { Enrollment } from "@/lib/courses";

const API = process.env.NEXT_PUBLIC_API_URL;

type EnrollFormProps = {
  courseId: string;
};

type Status = "idle" | "sending" | "done" | "rejected" | "error";

export function EnrollForm({ courseId }: EnrollFormProps) {
  const [studentName, setStudentName] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`${API}/enrollments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ courseId, studentName }),
      });

      if (res.status === 422) {
        const data = await res.json();
        setMessage(data.detail?.[0]?.msg || "Validation error");
        setStatus("rejected");
        return;
      }

      if (!res.ok) throw new Error(`API error: ${res.status}`);

      const enrollment: Enrollment = await res.json();
      setMessage(`Enrollment number: ${enrollment.id}`);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-sm flex-col gap-3">
      <label htmlFor="studentName" className="font-semibold text-sm">
        Your name
      </label>
      <input
        id="studentName"
        value={studentName}
        onChange={(e) => setStudentName(e.target.value)}
        className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        placeholder="Enter your name"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-md bg-slate-800 text-white px-4 py-2 font-bold hover:bg-slate-700 transition"
      >
        Enroll
      </button>
      {status === "done" && <p className="text-emerald-600 font-medium">You are enrolled. {message}</p>}
      {status === "rejected" && (
        <p className="text-red-600 text-sm">The server rejected the data: {message}</p>
      )}
      {status === "error" && (
        <p className="text-red-600 text-sm">Could not submit the enrollment</p>
      )}
    </form>
  );
}