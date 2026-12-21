import { notFound } from "next/navigation";
import { subjects, getSubject } from "@/lib/subjects";
import { getBook } from "@/lib/books";
import LectureView from "@/components/LectureView";

export function generateStaticParams() {
  return subjects.flatMap((s) =>
    getBook(s.slug).chapters.map((_, i) => ({ slug: s.slug, chapter: String(i + 1) }))
  );
}

export default async function LecturePage({ params }) {
  const { slug, chapter } = await params;
  const subject = getSubject(slug);
  const book = getBook(slug);
  const index = Number(chapter) - 1;
  if (!subject || !book || !book.chapters[index]) notFound();
  return (
    <LectureView
      subject={subject}
      book={book}
      chapter={book.chapters[index]}
      index={index}
      total={book.chapters.length}
    />
  );
}
