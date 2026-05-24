// компонент столбчатого графика переходов по часам
function HourlyChart({ data }) {
  // если данных нет, показываем сообщение вместо графика
  if (!data || data.length === 0) {
    return (
      <section className="card">
        <h2>Переходы по часам</h2>
        <p>Нет данных для построения графика.</p>
      </section>
    );
  }

  // находим максимальное количество переходов за один час
  // это нужно, чтобы рассчитать высоту остальных столбцов относительно максимального
  const maxClicks = Math.max(...data.map((item) => item.clicks));

  return (
    <section className="card">
      <h2>Переходы по часам</h2>

      <div className="hourly-chart">
        {data.map((item) => {
          // рассчитываем высоту столбца в процентах
          // минимальная высота 4%, чтобы часы с малым количеством переходов были видны
          const height =
            maxClicks > 0 ? Math.max((item.clicks / maxClicks) * 100, 4) : 4;

          return (
            // один столбец графика для конкретного часа
            <div className="hour-column" key={item.hour}>
              <div className="bar-wrapper">
                <div
                  className="bar"
                  style={{
                    height: `${height}%`,
                  }}
                  title={`${item.hour}:00 — ${item.clicks} переходов`}
                />
              </div>

              {/* подпись часа под столбцом */}
              <span className="hour-label">{item.hour}</span>
            </div>
          );
        })}
      </div>

      <p className="chart-hint">
        По оси X отображены часы суток, по оси Y — количество переходов.
      </p>
    </section>
  );
}

export default HourlyChart;