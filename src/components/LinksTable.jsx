import { Link } from "react-router-dom";

// компонент таблицы со списком коротких ссылок пользователя
function LinksTable({ links, onEdit, onDelete }) {
  // копирование значения в буфер обмена
  async function copyToClipboard(value) {
    await navigator.clipboard.writeText(value);
  }

  // если у пользователя нет ссылок, показываем сообщение
  if (links.length === 0) {
    return (
      <section className="card">
        <p>У вас пока нет коротких ссылок.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Мои ссылки</h2>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Исходный URL</th>
              <th>Короткая ссылка</th>
              <th>Код</th>
              <th>Действия</th>
            </tr>
          </thead>

          <tbody>
            {/* выводим каждую ссылку отдельной строкой таблицы */}
            {links.map((link) => (
              <tr key={link.code}>
                {/* исходная длинная ссылка */}
                <td className="url-cell">{link.original_url}</td>

                {/* готовая короткая ссылка */}
                <td>
                  <a href={link.short_url} target="_blank" rel="noreferrer">
                    {link.short_url}
                  </a>
                </td>

                {/* короткий код ссылки */}
                <td>{link.code}</td>

                {/* действия над ссылкой */}
                <td className="actions">
                  {/* копирование короткой ссылки */}
                  <button
                    className="secondary-button"
                    onClick={() => copyToClipboard(link.short_url)}
                  >
                    Копировать
                  </button>

                  {/* открытие модального окна изменения короткого кода */}
                  <button
                    className="secondary-button"
                    onClick={() => onEdit(link)}
                  >
                    Изменить
                  </button>

                  {/* переход на страницу статистики выбранной ссылки */}
                  <Link className="secondary-link" to={`/stats/${link.code}`}>
                    Статистика
                  </Link>

                  {/* удаление короткой ссылки */}
                  <button
                    className="danger-button"
                    onClick={() => onDelete(link.code)}
                  >
                    Удалить
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default LinksTable;