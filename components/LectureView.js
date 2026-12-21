"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const ORDINALS = ["الأولى","الثانية","الثالثة","الرابعة","الخامسة","السادسة","السابعة","الثامنة","التاسعة","العاشرة"];

export default function LectureView({ subject, book, chapter, index, total }) {
  return (
    <main className="wrap book-wrap">
      <div style={{ paddingTop: 28 }} className="no-print">
        <Link href={`/subject/${subject.slug}`} className="back">→ {subject.name}</Link>
      </div>

      <motion.section
        className="book-cover" style={{ "--grad": subject.gradient }}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="book-cover-icon">{subject.icon}</div>
        <div className="book-cover-badge">📄 المحاضرة {ORDINALS[index]}</div>
        <h1>{chapter.title}</h1>
        <p className="book-subtitle">{book.title}</p>
        <p className="book-author">{book.author}</p>
        <button className="book-print no-print" onClick={() => window.print()}>
          🖨️ حفظ المحاضرة PDF
        </button>
      </motion.section>

      <motion.section
        className="book-chapter panel"
        style={{ "--grad": subject.gradient, "--accent": subject.color }}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="chapter-band"><span>المحاضرة {ORDINALS[index]}</span></div>
        <h2>{chapter.title}</h2>
        {chapter.intro && <p className="chapter-intro">{chapter.intro}</p>}
        {chapter.blocks.map((b, j) => (
          <div className="section" key={j}>
            <h3>{b.h}</h3>
            <div className="formal"><b>التعريف الرسمي: </b>{b.formal}</div>
            <p className="simple"><b>ببساطة: </b>{b.simple}</p>
            {b.points?.length > 0 && (
              <ul className="book-points">
                {b.points.map((p, k) => <li key={k}>{p}</li>)}
              </ul>
            )}
          </div>
        ))}
      </motion.section>

      <div className="lecture-nav no-print" style={{ "--grad": subject.gradient }}>
        {index > 0 ? (
          <Link className="lecture-nav-btn" href={`/subject/${subject.slug}/book/${index}`}>
            → المحاضرة {ORDINALS[index - 1]}
          </Link>
        ) : <span />}
        {index < total - 1 && (
          <Link className="lecture-nav-btn" href={`/subject/${subject.slug}/book/${index + 2}`}>
            المحاضرة {ORDINALS[index + 1]} ←
          </Link>
        )}
      </div>
    </main>
  );
}
