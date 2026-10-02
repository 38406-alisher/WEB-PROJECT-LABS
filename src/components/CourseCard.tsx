import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type CourseCardProps = {
  id: string;
  title: string;
  description: string;
  credits: number;
  likes: number;
};

export function CourseCard({ id, title, description, credits, likes }: CourseCardProps) {
  return (
    <Link href={`/courses/${id}`}>
      {/* Пастельный мягкий фон (bg-amber-50/50), закругленные углы и плавный ховер */}
      <Card className="bg-slate-50/80 border-slate-200/80 hover:bg-amber-50/60 hover:border-amber-200 hover:shadow-md transition-all duration-200">
        <CardHeader>
          {/* Жирный шрифт font-bold и более тёмный пастельный оттенок текста */}
          <CardTitle className="text-xl font-bold text-slate-800 tracking-tight">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-slate-600 text-sm font-medium leading-relaxed">
            {description}
          </p>
          <div className="flex items-center justify-between text-sm pt-2 border-t border-slate-100">
            {/* Полужирный акцент на кредитах */}
            <span className="font-semibold text-slate-500">
              Credits: <strong className="text-slate-700 font-bold">{credits}</strong>
            </span>
            <Button variant="ghost" size="sm" className="font-bold text-rose-500 hover:text-rose-600 hover:bg-rose-50 gap-1.5">
              ❤ {likes}
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}