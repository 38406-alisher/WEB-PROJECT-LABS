"use client";

import { useState } from "react";
import type { Course } from "@/lib/courses";
import { Button } from "@/components/ui/button";

const API = process.env.NEXT_PUBLIC_API_URL;

type LikeButtonProps = {
  courseId: string;
  initialLikes: number;
};

export function LikeButton({ courseId, initialLikes }: LikeButtonProps) {
  const [likes, setLikes] = useState<number>(initialLikes);
  const [failed, setFailed] = useState(false);

  async function handleClick() {
    setFailed(false);
    try {
      const res = await fetch(`${API}/courses/${courseId}/like`, {
        method: "POST",
      });
      if (!res.ok) throw new Error("Like failed");
      const course: Course = await res.json();
      setLikes(course.likes);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div>
      <Button variant="ghost" size="sm" onClick={handleClick} className="text-rose-500 font-bold gap-1">
        ❤ {likes}
      </Button>
      {failed && <p className="text-xs text-red-500 mt-1">Failed to like</p>}
    </div>
  );
}