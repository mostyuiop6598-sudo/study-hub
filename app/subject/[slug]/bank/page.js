import { notFound } from "next/navigation";
import { subjects, getSubject } from "@/lib/subjects";
import { getBank } from "@/lib/banks";
import BankView from "@/components/BankView";

export function generateStaticParams() {
  return subjects.map((s) => ({ slug: s.slug }));
}

export default async function BankPage({ params }) {
  const { slug } = await params;
  const subject = getSubject(slug);
  const bank = getBank(slug);
  if (!subject || !bank) notFound();
  return <BankView subject={subject} bank={bank} />;
}
