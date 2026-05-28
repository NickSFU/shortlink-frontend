// import { useState } from "react";
// import { createShortLink } from "../api/links";

// // компонент формы для создания короткой ссылки
// function LinkForm({ onCreated }) {
//   // исходный url, который вводит пользователь
//   const [url, setUrl] = useState("");

//   // созданная короткая ссылка для отображения после успешного запроса
//   const [createdUrl, setCreatedUrl] = useState("");

//   // текст ошибки при неудачном создании ссылки
//   const [error, setError] = useState("");

//   // флаг загрузки, чтобы блокировать кнопку во время запроса
//   const [loading, setLoading] = useState(false);

//   // обработка отправки формы создания короткой ссылки
//   async function handleSubmit(event) {
//     event.preventDefault();

//     // очищаем старые сообщения и включаем состояние загрузки
//     setError("");
//     setCreatedUrl("");
//     setLoading(true);

//     try {
//       // отправляем исходный url на backend
//       const result = await createShortLink({ url });

//       // передаём созданную ссылку в родительский компонент
//       // id временный, пока настоящий id не придёт из повторной загрузки списка ссылок
//       onCreated({
//         id: Date.now(),
//         code: result.code,
//         short_url: result.short_url,
//         original_url: url,
//       });

//       // показываем пользователю готовую короткую ссылку
//       setCreatedUrl(result.short_url);

//       // очищаем поле ввода после успешного создания
//       setUrl("");
//     } catch {
//       // показываем ошибку, если backend вернул ошибку или запрос не прошёл
//       setError("Не удалось создать короткую ссылку");
//     } finally {
//       // выключаем состояние загрузки независимо от результата запроса
//       setLoading(false);
//     }
//   }

//   // копирование созданной короткой ссылки в буфер обмена
//   async function copyCreatedUrl() {
//     await navigator.clipboard.writeText(createdUrl);
//   }

//   return (
//     <section className="card">
//       <h2>Создать короткую ссылку</h2>

//       {/* форма ввода исходного url */}
//       <form className="link-form" onSubmit={handleSubmit}>
//         <input
//           type="url"
//           placeholder="https://example.com"
//           value={url}
//           onChange={(event) => setUrl(event.target.value)}
//           required
//         />

//         {/* кнопка создания ссылки. во время запроса блокируется */}
//         <button type="submit" disabled={loading}>
//           {loading ? "Создание..." : "Создать"}
//         </button>
//       </form>

//       {/* отображение ошибки, если она есть */}
//       {error && <p className="error">{error}</p>}

//       {/* блок с созданной короткой ссылкой */}
//       {createdUrl && (
//         <div className="created-link">
//           <span>{createdUrl}</span>

//           {/* кнопка копирования короткой ссылки */}
//           <button className="secondary-button" onClick={copyCreatedUrl}>
//             Копировать
//           </button>
//         </div>
//       )}
//     </section>
//   );
// }

// export default LinkForm;

import { useState } from "react";
import { createShortLink } from "../api/links";

// форма создания короткой ссылки
function LinkForm({ onCreated }) {
  const [url, setUrl] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await createShortLink({ url });

      onCreated({
        id: Date.now(),
        code: result.code,
        short_url: result.short_url,
        original_url: url,
      });

      setUrl("");
    } catch {
      setError("Не удалось создать короткую ссылку");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card">
      <h2>Создать короткую ссылку</h2>

      <form className="link-form" onSubmit={handleSubmit}>
        <input
          type="url"
          placeholder="https://example.com"
          value={url}
          onChange={(event) => {
            setUrl(event.target.value);
            setError("");
          }}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Создание..." : "Создать"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}
    </section>
  );
}

export default LinkForm;