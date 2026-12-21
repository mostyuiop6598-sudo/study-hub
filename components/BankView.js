"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const LETTERS = ["أ", "ب", "ج", "د", "هـ", "و"];

export default function BankView({ subject, bank }) {
  const total = bank.sections.reduce((n, s) => n + s.questions.length, 0);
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
        <div className="book-cover-icon">📝</div>
        <div className="book-cover-badge">📝 بنك الأسئلة — بالإجابات</div>
        <h1>{bank.title}</h1>
        <p className="book-subtitle">{bank.subtitle}</p>
        <p className="book-author">{total} سؤال · {bank.source}</p>
        <button className="book-print no-print" onClick={() => window.print()}>
          🖨️ حفظ بنك الأسئلة PDF
        </button>
      </motion.section>

      <nav className="book-toc panel no-print" style={{ "--accent": subject.color }}>
        <h2>📑 أقسام البنك</h2>
        <ol>
          {bank.sections.map((s, i) => (
            <li key={i}>
              <a href={`#bank-${i + 1}`}>{s.title}</a>
              <span className="bank-count">{s.questions.length} سؤال</span>
            </li>
          ))}
        </ol>
      </nav>

      {bank.sections.map((sec, i) => (
        <motion.section
          key={i} id={`bank-${i + 1}`} className="book-chapter panel"
          style={{ "--grad": subject.gradient, "--accent": subject.color }}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="chapter-band">
            <span>{sec.type === "mcq" ? "اختيار من متعدد" : sec.type === "tf" ? "صواب وخطأ" : "مقالي وتطبيقي"} · {sec.questions.length} سؤال</span>
          </div>
          <h2>{sec.title}</h2>

          {sec.questions.map((q, j) => (
            <div className="bank-q" key={j}>
              <h4><span className="bank-qnum">{j + 1}</span> {q.q}</h4>

              {sec.type === "mcq" && (
                <div className="bank-opts">
                  {q.options.map((opt, k) => (
                    <div key={k} className={`bank-opt${k === q.answer ? " correct" : ""}`}>
                      <span className="bank-letter">{LETTERS[k]}</span> {opt}
                      {k === q.answer && <span className="bank-check">✓</span>}
                    </div>
                  ))}
                </div>
              )}

              {sec.type === "tf" && (
                <div className={`bank-tf ${q.answer === "صح" ? "is-true" : "is-false"}`}>
                  الإجابة: {q.answer === "صح" ? "✓ صح" : "✗ خطأ"}
                </div>
              )}

              {sec.type === "essay" && q.answer && (
                <div className="bank-answer">
                  <b>الإجابة النموذجية:</b>
                  <div className="bank-answer-body">{q.answer}</div>
                </div>
              )}

              {q.why && <p className="why">💡 {q.why}</p>}
            </div>
          ))}
        </motion.section>
      ))}
    </main>
  );
}
