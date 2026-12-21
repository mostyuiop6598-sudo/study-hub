import { notFound } from "next/navigation";
import { subjects, getSubject } from "@/lib/subjects";
import { getBook } from "@/lib/books";
import BookView from "@/components/BookView";

export function generateStaticParams() {
  return subjects.map((s) => ({ slug: s.slug }));
}

export default async function BookPage({ params }) {
  const { slug } = await params;
  const subject = getSubject(slug);
  const book = getBook(slug);
  if (!subject || !book) notFound();
  return <BookView subject={subject} book={book} />;
}
