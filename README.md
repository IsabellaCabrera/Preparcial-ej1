
# 🎵 Song Finder (React)

Aplicación en **React** que permite:

* Buscar canciones usando la **API de iTunes**.
* Mostrar los resultados en tarjetas con imagen, título y artista.
* Marcar canciones como **favoritas (likes)**.
* Eliminar canciones de la lista de favoritos.

---

## ⚙️ Hooks y estados principales

* `search` → texto que escribe el usuario en el input.
* `songs` → lista de canciones obtenidas desde la API.
* `like` → canciones que el usuario marcó como favoritas.

---

## 🔑 Funciones principales

* **`getSongs()`** → hace la petición a la API de iTunes con `fetch`, guarda las canciones en `songs`.
* **`handleOnChange()`** → actualiza `search` mientras el usuario escribe.
* **`handleOnClickLike(song)`** → agrega una canción a `like` (si no está ya).
* **`handleOnClickDelete(song)`** → elimina una canción de la lista de favoritos.

---

## ⚡ useEffect

```js
useEffect(() => {
  getSongs()
}, [search])
```

* Se ejecuta cada vez que cambia el estado `search`.
* Llama a la API y actualiza los resultados mostrados.

---

## 🖼️ Render

* **Formulario de búsqueda** (`onChange` en el input actualiza `search`).
* **Resultados de canciones** → se renderizan con `SongCard`.
* **Lista de favoritas (liked songs)** → renderiza solo las canciones que se han marcado con like.

Cada `SongCard` recibe props como:

* `img`, `title`, `artist`
* `likeSong` → para dar like.
* `deleteSong` → para eliminar de favoritos.
* `isLiked` → valida si la canción ya está en la lista de favoritos.

---

## 🚀 Flujo

1. Usuario escribe en el input → `search` cambia.
2. `useEffect` detecta el cambio → llama a la API → guarda canciones en `songs`.
3. Usuario da like → canción pasa a la lista de `like`.
4. Usuario elimina de favoritos → se filtra la lista y se actualiza.



# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
