"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import AudioPart from "./AudioPart";

const TABS = [
  { id: "content", label: "📖 المحتوى" },
  { id: "videos", label: "🎬 فيديوهات الشرح" },
  { id: "quiz", label: "✍️ الاختبار" },
];

const ORDINALS = ["الأولى","الثانية","الثالثة","الرابعة","الخامسة","السادسة","السابعة","الثامنة","التاسعة","العاشرة"];

const fmtDur = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} دقيقة`;

export default function SubjectView({ subject, book, pages, bankInfo, audio }) {
  const [tab, setTab] = useState("content");
  const [answers, setAnswers] = useState({});
  const answered = Object.keys(answers).length;
  const score = subject.quiz.reduce(
    (n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0
  );

  return (
    <main className="wrap">
      <div style={{ paddingTop: 28 }}>
        <Link href="/" className="back">→ كل المواد</Link>
      </div>
      <motion.div
        className="subject-head" style={{ "--grad": subject.gradient }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="tile">{subject.icon}</div>
        <h1>{subject.name}</h1>
        <p>{subject.desc}</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.5 }}>
        <div className="book-pair">
          <Link href={`/subject/${subject.slug}/book`} className="book-hero pair" style={{ "--grad": subject.gradient }}>
            <span className="bh-icon">📕</span>
            <span>
              <h2>الكتاب كامل</h2>
              <p>كتاب المادة كله معاد صياغته بألوان جديدة{pages ? ` — ${pages.bookPages} صفحة` : ""} — دوس وافتح واقرأ أو احفظه PDF</p>
            </span>
            <span className="bh-arrow">←</span>
          </Link>
          <Link href={`/subject/${subject.slug}/summary`} className="summary-hero" style={{ "--grad": subject.gradient, "--accent": subject.color }}>
            <span className="bh-icon">⚡</span>
            <span>
              <h2>الملخص السريع</h2>
              <p>أهم التعريفات والنقط مركزة لليلة الامتحان — التعريف الرسمي وشرحه البسيط، بفهرس كامل</p>
            </span>
            <span className="bh-arrow">←</span>
          </Link>
        </div>

        <nav className="subject-toc" style={{ "--accent": subject.color }} aria-label="فهرس المادة">
          <h2>🧭 فهرس المادة</h2>
          <div className="toc-links">
            <Link href={`/subject/${subject.slug}/book`}>📕 الكتاب كامل{pages ? ` (${pages.bookPages} صفحة)` : ""}</Link>
            <Link href={`/subject/${subject.slug}/summary`}>⚡ الملخص السريع</Link>
            <Link href={`/subject/${subject.slug}/bank`}>📝 بنك الأسئلة{bankInfo ? ` (${bankInfo.count} سؤال)` : ""}</Link>
            {book.chapters.map((ch, i) => (
              <Link key={i} href={`/subject/${subject.slug}/book/${i + 1}`}>📄 المحاضرة {ORDINALS[i]}: {ch.title}</Link>
            ))}
            {audio && <a href="#audio">🎧 الشرح الصوتي — 4 أجزاء</a>}
            <a href="#quiz" onClick={(e) => { e.preventDefault(); setTab("quiz"); }}>✍️ الاختبار التفاعلي ({subject.quiz.length} سؤال)</a>
            <a href="#videos" onClick={(e) => { e.preventDefault(); setTab("videos"); }}>🎬 فيديوهات الشرح ({subject.videos.length})</a>
          </div>
        </nav>

        <Link href={`/subject/${subject.slug}/bank`} className="bank-hero" style={{ "--grad": subject.gradient, "--accent": subject.color }}>
          <span className="bh-icon">📝</span>
          <span>
            <h2>بنك الأسئلة — بالإجابات والتصحيح</h2>
            <p>كل أسئلة المادة متجمعة ومرتبة{bankInfo ? ` — ${bankInfo.count} سؤال${bankInfo.pages ? ` في ${bankInfo.pages} صفحة` : ""}` : ""} — دوس وافتح وراجع</p>
          </span>
          <span className="bh-arrow">←</span>
        </Link>

        {audio && (
          <>
            <h2 className="lectures-title" id="audio">🎧 الشرح الصوتي — 4 أجزاء ({fmtDur(audio.totalSeconds)})</h2>
            <div className="audio-grid">
              {audio.parts.map((p) => (
                <div key={p.n} className="audio-part" style={{ "--grad": subject.gradient, "--accent": subject.color }}>
                  <span className="lb-icon">🎧</span>
                  <span className="lb-text">
                    <b>الجزء {p.n}</b>
                    <small>{fmtDur(p.seconds)}</small>
                  </span>
                  <AudioPart src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${p.src}`} />
                </div>
              ))}
            </div>
          </>
        )}

        <h2 className="lectures-title">📄 المحاضرات — كل محاضرة ملف لوحدها</h2>
        <div className="lecture-grid">
          {book.chapters.map((ch, i) => (
            <Link
              key={i}
              href={`/subject/${subject.slug}/book/${i + 1}`}
              className="lecture-btn"
              style={{ "--grad": subject.gradient, "--accent": subject.color }}
            >
              <span className="lb-icon">📄</span>
              <span className="lb-text">
                <b>المحاضرة {ORDINALS[i]}</b>
                <small>{ch.title}{pages?.lectures?.[i] ? ` · ${pages.lectures[i].pages} صفحات` : ""}</small>
              </span>
              <span className="lb-arrow">←</span>
            </Link>
          ))}
        </div>
      </motion.div>

      <div className="tabs" style={{ "--grad": subject.gradient }}>
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab ${tab === t.id ? "active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {tab === t.id && (
              <motion.span className="pill" layoutId="tab-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
            )}
            {t.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {tab === "content" && (
            <div className="panel" style={{ "--accent": subject.color }}>
              {subject.sections.map((sec, i) => (
                <div className="section" key={i}>
                  <h3>{sec.title}</h3>
                  <div className="formal"><b>التعريف الرسمي: </b>{sec.formal}</div>
                  <p className="simple"><b>ببساطة: </b>{sec.simple}</p>
                </div>
              ))}
              <div className="pdf-row">
                {process.env.NEXT_PUBLIC_NO_PDFS === "1" ? (
                  <button className="pdf-btn" onClick={() => window.print()}>
                    🖨️ طباعة / حفظ المحتوى PDF
                  </button>
                ) : (
                  subject.pdfs.map((p) => (
                    <a key={p.href} className="pdf-btn" href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${p.href}`} download>
                      ⬇️ {p.label}
                    </a>
                  ))
                )}
              </div>
            </div>
          )}

          {tab === "videos" && (
            <div className="video-grid">
              {subject.videos.map((v) => (
                <div className="video" key={v.id}>
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  <p>{v.title}</p>
                </div>
              ))}
            </div>
          )}

          {tab === "quiz" && (
            <div className="panel">
              {subject.quiz.map((q, i) => (
                <div className="q" key={i}>
                  <h4>{i + 1}. {q.q}</h4>
                  {q.options.map((opt, j) => {
                    const picked = answers[i];
                    let cls = "opt";
                    if (picked !== undefined) {
                      if (j === q.answer) cls += " correct";
                      else if (j === picked) cls += " wrong";
                    }
                    return (
                      <button
                        key={j}
                        className={cls}
                        onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                      >
                        {opt}
                      </button>
                    );
                  })}
                  {answers[i] !== undefined && <p className="why">💡 {q.why}</p>}
                </div>
              ))}
              <div className="scorebar" style={{ "--grad": subject.gradient }}>
                <span>
                  نتيجتك: {score} / {subject.quiz.length}
                  {answered === subject.quiz.length &&
                    (score >= subject.quiz.length * 0.8
                      ? " — ممتاز يا مصطفى 🎉"
                      : score >= subject.quiz.length * 0.5
                      ? " — كويس، راجع الغلطات 💪"
                      : " — راجع المحتوى وحاول تاني 📚")}
                </span>
                <button className="reset" onClick={() => setAnswers({})}>
                  إعادة الاختبار
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
