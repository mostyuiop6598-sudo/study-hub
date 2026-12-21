import { notFound } from "next/navigation";
import { subjects, getSubject } from "@/lib/subjects";
import { getBook } from "@/lib/books";
import SummaryView from "@/components/SummaryView";

export function generateStaticParams() {
  return subjects.map((s) => ({ slug: s.slug }));
}

export default async function SummaryPage({ params }) {
  const { slug } = await params;
  const subject = getSubject(slug);
  if (!subject) notFound();
  return <SummaryView subject={subject} book={getBook(slug)} />;
}
