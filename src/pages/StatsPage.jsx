import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import { getLinkStats } from "../api/stats";
import HourlyChart from "../components/HourlyChart";

// страница статистики конкретной короткой ссылки
function StatsPage() {
  // получаем короткий код ссылки из адресной строки /stats/:code
  const { code } = useParams();

  // объект со статистикой ссылки полученный с backend
  const [stats, setStats] = useState(null);

  // текст ошибки при неудачной загрузке статистики
  const [error, setError] = useState("");

  // флаг загрузки статистики
  const [loading, setLoading] = useState(true);

  // загрузка статистики при открытии страницы или изменении code
  useEffect(() => {
    async function loadStats() {
      // если code отсутствует, запрос не выполняем
      if (!code) {
        return;
      }

      // очищаем старую ошибку и включаем состояние загрузки
      setError("");
      setLoading(true);

      try {
        // запрашиваем статистику по конкретной короткой ссылке
        const data = await getLinkStats(code);

        // сохраняем полученную статистику в состояние компонента
        setStats(data);
      } catch {
        // показываем ошибку если статистику загрузить не удалось
        setError("Не удалось загрузить статистику");
      } finally {
        // выключаем состояние загрузки независимо от результата запроса
        setLoading(false);
      }
    }

    loadStats();
  }, [code]);

  // форматирование даты последнего перехода для отображения пользователю
  function formatDate(value) {
    if (!value) {
      return "Нет данных";
    }

    // отображаем дату и время в часовом поясе браузера пользователя
    return new Date(value).toLocaleString("ru-RU");
  }

  return (
    <>
      {/* верхняя панель с названием приложения и кнопкой выхода */}
      <Navbar />

      <main className="page">
        {/* заголовок страницы статистики */}
        <div className="page-header">
          {/* ссылка возврата в личный кабинет */}
          <Link to="/dashboard" className="secondary-link">
            ← Назад
          </Link>

          <h1>Статистика ссылки</h1>
          <p>Код: {code}</p>
        </div>

        {/* отображение ошибки, если она есть */}
        {error && <p className="error">{error}</p>}

        {/* отображение состояния загрузки */}
        {loading && (
          <section className="card">
            <p>Загрузка...</p>
          </section>
        )}

        {/* отображение статистики после успешной загрузки */}
        {!loading && stats && (
          <>
            {/* карточки с основными показателями статистики */}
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
                value={stats.top_referer || "Прямой переход"}
              />
            </section>

            {/* график распределения переходов по часам */}
            <HourlyChart data={stats.clicks_by_hour} />
          </>
        )}
      </main>
    </>
  );
}

export default StatsPage;