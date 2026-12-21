import { notFound } from "next/navigation";
import { subjects, getSubject } from "@/lib/subjects";
import SubjectView from "@/components/SubjectView";
import { getBook } from "@/lib/books";
import { bankCount } from "@/lib/banks";
import lecturePages from "@/lib/lecture-pages.json";
import bankPages from "@/lib/bank-pages.json";
import audioData from "@/lib/audio.json";

export function generateStaticParams() {
  return subjects.map((s) => ({ slug: s.slug }));
}

export default async function SubjectPage({ params }) {
  const { slug } = await params;
  const subject = getSubject(slug);
  if (!subject) notFound();
  const bankInfo = { count: bankCount(slug), pages: bankPages[slug]?.pages };
  return <SubjectView subject={subject} book={getBook(slug)} pages={lecturePages[slug]} bankInfo={bankInfo} audio={audioData[slug]} />;
}
