import { subjects } from "@/lib/subjects";
import HomeCards from "@/components/HomeCards";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  return (
    <main className="wrap">
      <Dashboard />
      <h2 className="dash-title">📚 موادك الدراسية</h2>
      <HomeCards subjects={subjects} />
    </main>
  );
}
