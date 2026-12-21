"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* Animated papers organizing themselves — «كل ورقة بترجع مكانها» */
const PAPERS = [
  { x: -150, y: -46, r: -24, c: "#0071e3", label: "📈" },
  { x: 140, y: -58, r: 18, c: "#bf5af2", label: "💹" },
  { x: -118, y: 42, r: 14, c: "#ff6482", label: "🏛️" },
  { x: 128, y: 38, r: -16, c: "#ff9f0a", label: "☕" },
  { x: -40, y: -84, r: 8, c: "#30d158", label: "🗄️" },
  { x: 52, y: 72, r: -7, c: "#64d2ff", label: "📝" },
];

function PapersHero() {
  const [tidy, setTidy] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setTidy(true), 700);
    const iv = setInterval(() => setTidy((v) => !v), 4200);
    return () => { clearTimeout(t1); clearInterval(iv); };
  }, []);
  return (
    <div className="papers-stage" aria-hidden="true">
      <div className="papers-folder">🗂️</div>
      {PAPERS.map((p, i) => (
        <motion.div
          key={i}
          className="paper-sheet"
          style={{ "--pc": p.c, zIndex: i + 1 }}
          animate={
            tidy
              ? { x: (i - 2.5) * 7, y: -i * 5, rotate: (i - 2.5) * 2.2, scale: 1 }
              : { x: p.x, y: p.y, rotate: p.r, scale: 0.94 }
          }
          transition={{ type: "spring", stiffness: 90, damping: 15, delay: i * 0.09 }}
        >
          <span className="paper-icon">{p.label}</span>
          <i /><i /><i className="short" />
        </motion.div>
      ))}
      <motion.p
        className="papers-caption"
        animate={{ opacity: tidy ? 1 : 0.35, y: tidy ? 0 : 6 }}
        transition={{ duration: 0.5 }}
      >
        كل ورقة بترجع مكانها ✨
      </motion.p>
    </div>
  );
}

function ExamBanner() {
  const [date, setDate] = useState("");
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    try { setDate(localStorage.getItem("examDate") || ""); } catch {}
  }, []);
  const save = (v) => {
    setDate(v); setEditing(false);
    try { v ? localStorage.setItem("examDate", v) : localStorage.removeItem("examDate"); } catch {}
  };
  let days = null;
  if (date) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    days = Math.round((new Date(date + "T00:00:00") - today) / 86400000);
  }
  return (
    <motion.div
      className="exam-alert"
      initial={{ opacity: 0, y: -18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.35, type: "spring", stiffness: 160, damping: 18 }}
      role="alert"
    >
      <span className="exam-alert-icon">⏰</span>
      <div className="exam-alert-text">
        <b>انتهى الوقت! الامتحانات قربت!</b>
        <p>
          {days === null
            ? "حدّد معاد أول امتحان وهنعدّ الأيام مع بعض — كل يوم مذاكرة بيفرق 💪"
            : days > 1
            ? `فاضل ${days} يوم على أول امتحان — يلا نلمّ المواد مادة مادة 📚`
            : days === 1
            ? "الامتحان بكرة! راجع بنوك الأسئلة والملخصات بسرعة 🚀"
            : days === 0
            ? "الامتحان النهاردة — بالتوفيق يا مصطفى، أنت قدها 🎓"
            : "الامتحان عدّى — حدّث المعاد للامتحان اللي جاي 📅"}
        </p>
      </div>
      {editing || days === null ? (
        <input
          type="date" className="exam-date" value={date} aria-label="معاد أول امتحان"
          onChange={(e) => save(e.target.value)}
        />
      ) : (
        <button className="exam-edit" onClick={() => setEditing(true)}>✏️ غيّر المعاد</button>
      )}
    </motion.div>
  );
}

export default function Dashboard() {
  const [greeting, setGreeting] = useState("نورت يا مصطفى");
  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(h < 12 ? "صباح الفل يا مصطفى" : h < 18 ? "نورت يا مصطفى" : "مساء الفل يا مصطفى");
  }, []);
  return (
    <section className="dashboard">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
        <span className="badge">🎓 منصة مصطفى الشخصية للمذاكرة</span>
        <h1>{greeting} 👋<br /><span className="grad">موادك كلها في مكان واحد.</span></h1>
        <p className="dash-sub">الكتب والمحاضرات والملخصات وبنوك الأسئلة والشرح الصوتي والاختبارات — منظمة وجاهزة، كل ورقة في مكانها.</p>
      </motion.div>
      <PapersHero />
      <ExamBanner />
    </section>
  );
}
