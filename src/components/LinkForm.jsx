import { useState } from "react";
import { createShortLink } from "../api/links";

function LinkForm({ onCreated }) {
  const [url, setUrl] = useState("");
  const [createdUrl, setCreatedUrl] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setCreatedUrl("");
    setLoading(true);

    try {
      const result = await createShortLink({ url });

      onCreated({
        id: Date.now(),
        code: result.code,
        short_url: result.short_url,
        original_url: url,
      });

      setCreatedUrl(result.short_url);
      setUrl("");
    } catch {
      setError("Не удалось создать короткую ссылку");
    } finally {
      setLoading(false);
    }
  }

  async function copyCreatedUrl() {
    await navigator.clipboard.writeText(createdUrl);
  }

  return (
    <section className="card">
      <h2>Создать короткую ссылку</h2>

      <form className="link-form" onSubmit={handleSubmit}>
        <input
          type="url"
          placeholder="https://example.com"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Создание..." : "Создать"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {createdUrl && (
        <div className="created-link">
          <span>{createdUrl}</span>
          <button className="secondary-button" onClick={copyCreatedUrl}>
            Копировать
          </button>
        </div>
      )}
    </section>
  );
}

export default LinkForm;