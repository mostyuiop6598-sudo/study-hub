"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function HomeCards({ subjects }) {
  return (
    <div className="grid">
      {subjects.map((s, i) => (
        <motion.div
          key={s.slug}
          initial={{ opacity: 0, y: 36, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: i * 0.09, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -8 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link href={`/subject/${s.slug}`} className="card" style={{ "--grad": s.gradient }}>
            <div className="tile">{s.icon}</div>
            <h2>{s.name}</h2>
            <div className="en">{s.en}</div>
            <p>{s.desc}</p>
            <div className="meta">
              <div className="chips">
                <span className="chip">🎬 {s.videos.length} فيديو</span>
                <span className="chip">📖 {s.sections.length} دروس</span>
                <span className="chip">✍️ اختبار {s.quiz.length}</span>
              </div>
              <span className="arrow">←</span>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
