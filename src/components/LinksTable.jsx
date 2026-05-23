import { Link } from "react-router-dom";

function LinksTable({ links, onEdit, onDelete }) {
  async function copyToClipboard(value) {
    await navigator.clipboard.writeText(value);
  }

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
            {links.map((link) => (
              <tr key={link.code}>
                <td className="url-cell">{link.original_url}</td>

                <td>
                  <a href={link.short_url} target="_blank" rel="noreferrer">
                    {link.short_url}
                  </a>
                </td>

                <td>{link.code}</td>

                <td className="actions">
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