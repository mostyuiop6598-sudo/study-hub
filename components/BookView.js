"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function BookView({ subject, book }) {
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
        <div className="book-cover-badge">📕 الكتاب المعاد صياغته</div>
        <h1>{book.title}</h1>
        <p className="book-subtitle">{book.subtitle}</p>
        <p className="book-author">{book.author}</p>
        <button className="book-print no-print" onClick={() => window.print()}>
          🖨️ حفظ الكتاب PDF
        </button>
      </motion.section>

      <nav className="book-toc panel no-print" style={{ "--accent": subject.color }}>
        <h2>📑 فهرس الكتاب</h2>
        <ol>
          {book.chapters.map((ch, i) => (
            <li key={i}><a href={`#ch-${i + 1}`}>{ch.title}</a></li>
          ))}
        </ol>
      </nav>

      {book.chapters.map((ch, i) => (
        <motion.section
          key={i} id={`ch-${i + 1}`} className="book-chapter panel"
          style={{ "--grad": subject.gradient, "--accent": subject.color }}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="chapter-band"><span>الفصل {i + 1}</span></div>
          <h2>{ch.title}</h2>
          {ch.intro && <p className="chapter-intro">{ch.intro}</p>}
          {ch.blocks.map((b, j) => (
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
      ))}
    </main>
  );
}
