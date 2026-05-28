// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import LinkForm from "../components/LinkForm";
// import LinksTable from "../components/LinksTable";
// import EditLinkModal from "../components/EditLinkModal";
// import { deleteShortLink, getMyLinks } from "../api/links";

// // страница личного кабинета пользователя
// function DashboardPage() {
//   // список коротких ссылок пользователя
//   const [links, setLinks] = useState([]);

//   // ссылка, которая сейчас редактируется
//   // если значение null, модальное окно редактирования не отображается
//   const [editingLink, setEditingLink] = useState(null);

//   // текст ошибки при загрузке, удалении или изменении ссылок
//   const [error, setError] = useState("");

//   // флаг загрузки списка ссылок
//   const [loading, setLoading] = useState(true);

//   // загрузка списка ссылок пользователя с backend
//   async function loadLinks() {
//     // очищаем старую ошибку и включаем состояние загрузки
//     setError("");
//     setLoading(true);

//     try {
//       // получаем список ссылок текущего авторизованного пользователя
//       const data = await getMyLinks();

//       // сохраняем ссылки в состояние компонента
//       setLinks(data);
//     } catch {
//       // показываем ошибку, если запрос не прошёл
//       setError("Не удалось загрузить список ссылок");
//     } finally {
//       // выключаем состояние загрузки независимо от результата запроса
//       setLoading(false);
//     }
//   }

//   // при первом открытии страницы загружаем список ссылок
//   useEffect(() => {
//     loadLinks();
//   }, []);

//   // добавление новой созданной ссылки в начало списка
//   function handleCreated(link) {
//     setLinks((currentLinks) => [link, ...currentLinks]);
//   }

//   // удаление короткой ссылки
//   async function handleDelete(code) {
//     // запрашиваем подтверждение перед удалением
//     const confirmed = window.confirm("Удалить ссылку?");

//     if (!confirmed) {
//       return;
//     }

//     try {
//       // отправляем запрос на удаление ссылки
//       await deleteShortLink(code);

//       // удаляем ссылку из локального состояния,
//       // чтобы не перезагружать весь список заново
//       setLinks((currentLinks) =>
//         currentLinks.filter((link) => link.code !== code)
//       );
//     } catch {
//       // показываем ошибку, если удалить ссылку не удалось
//       setError("Не удалось удалить ссылку");
//     }
//   }

//   // обновление ссылки в списке после изменения короткого кода
//   function handleUpdated(oldCode, newCode, shortUrl) {
//     setLinks((currentLinks) =>
//       currentLinks.map((link) => {
//         // если это не редактируемая ссылка, оставляем её без изменений
//         if (link.code !== oldCode) {
//           return link;
//         }

//         // обновляем короткий код и готовую короткую ссылку
//         return {
//           ...link,
//           code: newCode,
//           short_url: shortUrl,
//         };
//       })
//     );
//   }

//   return (
//     <>
//       {/* верхняя панель с названием приложения и кнопкой выхода */}
//       <Navbar />

//       <main className="page">
//         {/* заголовок личного кабинета */}
//         <div className="page-header">
//           <h1>Личный кабинет</h1>
//           <p>Создавайте короткие ссылки и отслеживайте переходы.</p>
//         </div>

//         {/* форма создания новой короткой ссылки */}
//         <LinkForm onCreated={handleCreated} />

//         {/* отображение ошибки, если она есть */}
//         {error && <p className="error">{error}</p>}

//         {/* пока список ссылок загружается, показываем состояние загрузки */}
//         {loading ? (
//           <section className="card">
//             <p>Загрузка...</p>
//           </section>
//         ) : (
//           // таблица со списком ссылок пользователя
//           <LinksTable
//             links={links}
//             onEdit={setEditingLink}
//             onDelete={handleDelete}
//           />
//         )}

//         {/* модальное окно изменения короткого кода */}
//         <EditLinkModal
//           link={editingLink}
//           onClose={() => setEditingLink(null)}
//           onUpdated={handleUpdated}
//         />
//       </main>
//     </>
//   );
// }

// export default DashboardPage;

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import LinkForm from "../components/LinkForm";
import LinksTable from "../components/LinksTable";
import EditLinkModal from "../components/EditLinkModal";
import { deleteShortLink, getMyLinks } from "../api/links";

function DashboardPage() {
  const [links, setLinks] = useState([]);
  const [editingLink, setEditingLink] = useState(null);

  const [lastShortLink, setLastShortLink] = useState(null);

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

  async function copyLastShortLink() {
    if (!lastShortLink) {
      return;
    }

    await navigator.clipboard.writeText(lastShortLink.short_url);
  }

  function handleCreated(link) {
    setLinks((currentLinks) => [link, ...currentLinks]);

    setLastShortLink({
      code: link.code,
      short_url: link.short_url,
    });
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

      if (lastShortLink?.code === code) {
        setLastShortLink(null);
      }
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

    setLastShortLink({
      code: newCode,
      short_url: shortUrl,
    });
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

        {lastShortLink && (
          <section className="created-link">
            <span>{lastShortLink.short_url}</span>

            <button className="secondary-button" onClick={copyLastShortLink}>
              Копировать
            </button>
          </section>
        )}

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