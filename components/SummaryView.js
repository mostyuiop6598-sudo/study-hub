"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SummaryView({ subject, book }) {
  return (
    <main className="wrap">
      <div style={{ paddingTop: 28 }}>
        <Link href={`/subject/${subject.slug}`} className="back">→ {subject.name}</Link>
      </div>
      <motion.div
        className="book-cover" style={{ "--grad": subject.gradient }}
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="book-cover-icon">⚡</div>
        <span className="book-cover-badge">ملخص سريع — ليلة الامتحان</span>
        <h1>ملخص {subject.name}</h1>
        <p className="book-subtitle">أهم التعريفات والنقط في صورة مركزة — التعريف الرسمي وبعده الشرح البسيط</p>
        <button className="book-print no-print" onClick={() => window.print()}>🖨️ طباعة / حفظ الملخص PDF</button>
      </motion.div>

      <div className="panel book-toc" style={{ "--accent": subject.color }}>
        <h2>🧭 فهرس الملخص</h2>
        <ol>
          {subject.sections.map((sec, i) => (
            <li key={i}><a href={`#sum-${i}`}>{sec.title}</a></li>
          ))}
          {book?.chapters?.map((ch, i) => (
            <li key={`ch-${i}`}><a href={`#sum-ch-${i}`}>أهم نقط: {ch.title}</a></li>
          ))}
        </ol>
      </div>

      <div className="panel" style={{ "--accent": subject.color, marginTop: 26 }}>
        {subject.sections.map((sec, i) => (
          <div className="section" key={i} id={`sum-${i}`} style={{ scrollMarginTop: 110 }}>
            <h3>{sec.title}</h3>
            <div className="formal"><b>التعريف الرسمي: </b>{sec.formal}</div>
            <p className="simple"><b>ببساطة: </b>{sec.simple}</p>
          </div>
        ))}
      </div>

      {book?.chapters?.map((ch, i) => {
        const points = (ch.blocks || []).flatMap((b) => (b.points || []).slice(0, 2)).slice(0, 6);
        if (!points.length) return null;
        return (
          <div className="panel book-chapter" key={i} id={`sum-ch-${i}`} style={{ "--grad": subject.gradient, "--accent": subject.color }}>
            <div className="chapter-band">⚡ أهم النقط</div>
            <h2>{ch.title}</h2>
            {ch.intro && <p className="chapter-intro">{ch.intro}</p>}
            <ul className="book-points">
              {points.map((pt, j) => <li key={j}>{pt}</li>)}
            </ul>
          </div>
        );
      })}
    </main>
  );
}
