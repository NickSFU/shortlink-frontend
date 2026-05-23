import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import LinkForm from "../components/LinkForm";
import LinksTable from "../components/LinksTable";
import EditLinkModal from "../components/EditLinkModal";
import { deleteShortLink, getMyLinks } from "../api/links";

function DashboardPage() {
  const [links, setLinks] = useState([]);
  const [editingLink, setEditingLink] = useState(null);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadLinks() {
    setError("");
    setLoading(true);

    try {
      const data = await getMyLinks();
      setLinks(data);
    } catch {
      setError("Не удалось загрузить список ссылок");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLinks();
  }, []);

  function handleCreated(link) {
    setLinks((currentLinks) => [link, ...currentLinks]);
  }

  async function handleDelete(code) {
    const confirmed = window.confirm("Удалить ссылку?");

    if (!confirmed) {
      return;
    }

    try {
      await deleteShortLink(code);

      setLinks((currentLinks) =>
        currentLinks.filter((link) => link.code !== code)
      );
    } catch {
      setError("Не удалось удалить ссылку");
    }
  }

  function handleUpdated(oldCode, newCode, shortUrl) {
    setLinks((currentLinks) =>
      currentLinks.map((link) => {
        if (link.code !== oldCode) {
          return link;
        }

        return {
          ...link,
          code: newCode,
          short_url: shortUrl,
        };
      })
    );
  }

  return (
    <>
      <Navbar />

      <main className="page">
        <div className="page-header">
          <h1>Личный кабинет</h1>
          <p>Создавайте короткие ссылки и отслеживайте переходы.</p>
        </div>

        <LinkForm onCreated={handleCreated} />

        {error && <p className="error">{error}</p>}

        {loading ? (
          <section className="card">
            <p>Загрузка...</p>
          </section>
        ) : (
          <LinksTable
            links={links}
            onEdit={setEditingLink}
            onDelete={handleDelete}
          />
        )}

        <EditLinkModal
          link={editingLink}
          onClose={() => setEditingLink(null)}
          onUpdated={handleUpdated}
        />
      </main>
    </>
  );
}

export default DashboardPage;