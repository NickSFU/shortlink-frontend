import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import { getLinkStats } from "../api/stats";

function StatsPage() {
  const { code } = useParams();

  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      if (!code) {
        return;
      }

      setError("");
      setLoading(true);

      try {
        const data = await getLinkStats(code);
        setStats(data);
      } catch {
        setError("Не удалось загрузить статистику");
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, [code]);

  function formatDate(value) {
    if (!value) {
      return "Нет данных";
    }

    return new Date(value).toLocaleString("ru-RU");
  }

  return (
    <>
      <Navbar />

      <main className="page">
        <div className="page-header">
          <Link to="/dashboard" className="secondary-link">
            ← Назад
          </Link>

          <h1>Статистика ссылки</h1>
          <p>Код: {code}</p>
        </div>

        {error && <p className="error">{error}</p>}

        {loading && (
          <section className="card">
            <p>Загрузка...</p>
          </section>
        )}

        {!loading && stats && (
          <section className="stats-grid">
            <StatCard title="Всего переходов" value={stats.total_clicks} />
            <StatCard title="Уникальные IP" value={stats.unique_ips} />

            <StatCard
              title="Последний переход"
              value={formatDate(stats.last_click_at)}
            />

            <StatCard title="Пиковый час" value={`${stats.peak_hour}:00`} />

            <StatCard
              title="Топовый источник"
              value={stats.top_referer || "Нет данных"}
            />
          </section>
        )}
      </main>
    </>
  );
}

export default StatsPage;