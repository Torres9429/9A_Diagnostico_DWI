# 📚 Booklify

## Descripción

**Booklify** es una aplicación web para gestionar tu biblioteca personal. Permite registrar, consultar, filtrar, editar y eliminar libros. Funciona completamente en el navegador: **no requiere backend ni base de datos**, ya que toda la información se guarda en `localStorage`.

---

## 🛠️ Tecnologías utilizadas

| Capa        | Tecnología                        |
|-------------|-----------------------------------|
| Frontend    | React 18                          |
| Estilos     | CSS puro con variables            |
| Persistencia| `localStorage` del navegador      |
| Fuentes     | Google Fonts (Playfair Display + DM Sans) |
| Build tool  | Create React App / react-scripts  |

---

## ✅ Funcionalidades

- 📖 **Registrar libros** con 6 campos: título, autor, ISBN, género, año de publicación y descripción
- 🔍 **Buscar** por título o autor en tiempo real
- 🏷️ **Filtrar** por género con etiquetas interactivas
- ✏️ **Editar** registros existentes con validaciones
- 🗑️ **Eliminar** con diálogo de confirmación
- 💾 **Persistencia automática** en `localStorage` (los datos sobreviven al cerrar el navegador)
- 🔔 **Notificaciones** toast para cada acción

---

## ▶️ Instrucciones para ejecutar

### Requisitos previos

- Node.js 18+
- npm 9+

### Pasos

```bash
# 1. Entrar a la carpeta del proyecto
cd booklify

# 2. Instalar dependencias
npm install

# 3. Arrancar en modo desarrollo
npm start
```

La aplicación abrirá automáticamente en **http://localhost:3000**

### Build para producción

```bash
npm run build
```

Genera la carpeta `build/` lista para desplegar en cualquier servidor estático (Netlify, Vercel, GitHub Pages, etc.)

---

## 📂 Estructura del proyecto

```
booklify/
├── public/
│   └── index.html
├── src/
│   ├── App.js              ← Componente raíz
│   ├── App.css
│   ├── index.js
│   ├── hooks/
│   │   └── useBooks.js     ← Estado global de libros
│   ├── services/
│   │   └── bookStorage.js  ← CRUD sobre localStorage
│   └── components/
│       ├── BookCard        ← Tarjeta de cada libro
│       ├── BookModal       ← Formulario crear / editar
│       ├── ConfirmDialog   ← Confirmación de borrado
│       └── Toast           ← Notificaciones
├── package.json
└── README.md
```

---

## 🤖 Uso de Inteligencia Artificial

Este proyecto fue desarrollado **con asistencia de IA (Claude de Anthropic)**, utilizada para:

- Diseño de la arquitectura de componentes
- Generación del servicio `bookStorage.js` sobre `localStorage`
- Creación del custom hook `useBooks`
- Estilos CSS y diseño visual
- Redacción de este README
