import { useEffect, useState } from "react";
import { updateShortLink } from "../api/links";

// компонент модального окна для изменения короткого кода ссылки
function EditLinkModal({ link, onClose, onUpdated }) {
  // значение нового короткого кода
  const [code, setCode] = useState("");

  // текст ошибки при неудачном обновлении
  const [error, setError] = useState("");

  // флаг загрузки, чтобы блокировать кнопку во время запроса
  const [loading, setLoading] = useState(false);

  // при открытии модального окна подставляем текущий код ссылки в input
  useEffect(() => {
    if (link) {
      setCode(link.code);
      setError("");
    }
  }, [link]);

  // если ссылка не выбрана, модальное окно не отображается
  if (!link) {
    return null;
  }

  // обработка отправки формы изменения короткого кода
  async function handleSubmit(event) {
    event.preventDefault();

    // сбрасываем старую ошибку и включаем состояние загрузки
    setError("");
    setLoading(true);

    try {
      // отправляем запрос на backend для изменения короткого кода
      const result = await updateShortLink(link.code, { code });

      // обновляем ссылку в состоянии родительского компонента
      onUpdated(link.code, result.code, result.short_url);

      // закрываем модальное окно после успешного обновления
      onClose();
    } catch {
      // показываем ошибку, если backend вернул ошибку 
      setError("Не удалось изменить короткий код");
    } finally {
      // выключаем состояние загрузки независимо от результата запроса
      setLoading(false);
    }
  }

  return (
    // затемнённый фон модального окна
    <div className="modal-backdrop">
      {/* само модальное окно */}
      <div className="modal">
        <h2>Изменить короткий код</h2>

        {/* отображение ошибки, если она есть */}
        {error && <p className="error">{error}</p>}

        {/* форма изменения короткого кода */}
        <form onSubmit={handleSubmit}>
          <label>
            Новый код
            <input
              value={code}
              onChange={(event) => setCode(event.target.value)}
              required
              minLength={3}
              maxLength={32}
            />
          </label>

          <div className="modal-actions">
            {/* кнопка сохранения. во время запроса блокируется */}
            <button type="submit" disabled={loading}>
              {loading ? "Сохранение..." : "Сохранить"}
            </button>

            {/* кнопка закрытия модального окна без сохранения */}
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditLinkModal;