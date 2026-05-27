import { Link } from "react-router-dom";

// компонент таблицы со списком коротких ссылок пользователя
function LinksTable({ links, onEdit, onDelete }) {
  // копирование значения в буфер обмена
  async function copyToClipboard(value) {
    await navigator.clipboard.writeText(value);
  }

  // убирает http:// и https:// из исходной ссылки только для отображения
  function formatOriginalURL(value) {
    return value.replace(/^https?:\/\//, "");
  }

  // заменяет localhost:8080 на shortlink и убирает протокол только для отображения
  function formatShortURL(value) {
    return value
      .replace(/^https?:\/\//, "")
      .replace(/^localhost:8080/, "shortlink");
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
        <table className="links-table">
          <colgroup>
            <col className="col-original" />
            <col className="col-short" />
            <col className="col-code" />
            <col className="col-actions" />
          </colgroup>

          <thead>
            <tr>
              <th>Исходный URL</th>
              <th>Короткая ссылка</th>
              <th>Код</th>
              <th>Действия</th>
            </tr>
          </thead>

          <tbody>
            {links.map((link) => (
              <tr key={link.code}>
                {/* исходная длинная ссылка */}
                <td className="url-cell">
                  <div className="tooltip-wrapper">
                    <span className="truncate-text">
                      {formatOriginalURL(link.original_url)}
                    </span>

                    <div className="custom-tooltip">
                      {link.original_url}
                    </div>
                  </div>
                </td>

                {/* готовая короткая ссылка */}
                <td className="short-url-cell">
                  <div className="tooltip-wrapper">
                    <a
                      className="truncate-text"
                      href={link.short_url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {formatShortURL(link.short_url)}
                    </a>

                    <div className="custom-tooltip">
                      {link.short_url}
                    </div>
                  </div>
                </td>

                {/* короткий код ссылки */}
                <td className="code-cell">
                  <span className="code-text">{link.code}</span>
                </td>

                {/* действия над ссылкой */}
                <td className="actions-cell">
                  <div className="actions">
                    <button
                      className="secondary-button"
                      onClick={() => copyToClipboard(link.short_url)}
                    >
                      Копировать
                    </button>

                    <button
                      className="secondary-button"
                      onClick={() => onEdit(link)}
                    >
                      Изменить
                    </button>

                    <Link className="secondary-link" to={`/stats/${link.code}`}>
                      Статистика
                    </Link>

                    <button
                      className="danger-button"
                      onClick={() => onDelete(link.code)}
                    >
                      Удалить
                    </button>
                  </div>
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