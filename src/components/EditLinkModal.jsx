import { useEffect, useState } from "react";
import { updateShortLink } from "../api/links";

function EditLinkModal({ link, onClose, onUpdated }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (link) {
      setCode(link.code);
      setError("");
    }
  }, [link]);

  if (!link) {
    return null;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await updateShortLink(link.code, { code });

      onUpdated(link.code, result.code, result.short_url);
      onClose();
    } catch {
      setError("Не удалось изменить короткий код");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Изменить короткий код</h2>

        {error && <p className="error">{error}</p>}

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
            <button type="submit" disabled={loading}>
              {loading ? "Сохранение..." : "Сохранить"}
            </button>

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