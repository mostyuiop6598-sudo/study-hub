import "./globals.css";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export const metadata = {
  title: "منصة مصطفى للمذاكرة",
  description: "مواد مصطفى الدراسية: كتب ومحاضرات وملخصات وبنوك أسئلة وشرح صوتي واختبارات تفاعلية",
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <header className="top">
          <div className="top-in">
            <Link href="/" className="logo"><span className="dot">📚</span> منصة <span>المذاكرة</span></Link>
            <ThemeToggle />
          </div>
        </header>
        {children}
        <footer>منصة شخصية لمصطفى — صُنعت بحب للمذاكرة 🎓</footer>
      </body>
    </html>
  );
}
