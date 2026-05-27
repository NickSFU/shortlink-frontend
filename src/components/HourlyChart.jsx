function HourlyChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <section className="card">
        <h2>Переходы по часам</h2>
        <p>Нет данных для построения графика.</p>
      </section>
    );
  }

  const maxClicks = Math.max(...data.map((item) => item.clicks));

  return (
    <section className="card">
      <h2>Переходы по часам</h2>

      <div className="hourly-chart">
        {data.map((item) => {
          const height =
            maxClicks > 0 ? Math.max((item.clicks / maxClicks) * 100, 4) : 4;

          return (
            <div className="hour-column" key={item.hour}>
              <div className="bar-wrapper">
                <div
                  className="bar"
                  style={{
                    height: `${height}%`,
                  }}
                >
                  <div className="bar-tooltip">
                    {item.clicks} переходов
                  </div>
                </div>
              </div>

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