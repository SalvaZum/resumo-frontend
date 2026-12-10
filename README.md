# Resumo 📚

Plataforma web para encontrar y comprar **resúmenes universitarios** en PDF. Los estudiantes navegan el catálogo, filtran por universidad o materia y pagan con **Mercado Pago**. Un panel de administración privado permite cargar y borrar resúmenes.

> _Resúmenes que te acercan a tus objetivos._

## ✨ Funcionalidades

**Para estudiantes**

- **Inicio:** presentación, acceso por universidad (UNC, UTN, Siglo 21, UCC y otras) y una selección de resúmenes destacados.
- **Catálogo:** todos los resúmenes con:
  - buscador por nombre de materia o universidad,
  - filtros por universidad con casillas,
  - paginación de 8 resultados por página.
- **Detalle del resumen:** modal con universidad, año, precio y temario dividido en módulos.
- **Compra:** el botón de pago pide una preferencia al backend y redirige al checkout de Mercado Pago.
- **Pedidos a medida y contacto** por WhatsApp.

**Para administración** (`/panelAdministrador`)

- Inicio de sesión con **Firebase Authentication**.
- Formulario para crear resúmenes: título, universidad, precio, año, imagen de portada, link al PDF y módulos con sus temas.
- Listado de resúmenes cargados con opción de eliminarlos.

## 🧰 Tecnologías

| Herramienta | Uso |
|-------------|-----|
| [React 19](https://react.dev/) + [Vite](https://vite.dev/) | Interfaz y entorno de desarrollo |
| [React Router](https://reactrouter.com/) | Navegación entre páginas |
| [Tailwind CSS v4](https://tailwindcss.com/) | Estilos |
| [Firebase](https://firebase.google.com/) (Firestore + Auth) | Base de datos de resúmenes y login del administrador |
| [Mercado Pago](https://www.mercadopago.com.ar/developers) | Pagos (a través de un backend aparte) |
| [Vercel](https://vercel.com/) | Hosting |

## 📁 Estructura

```
src/
├── pages/
│   ├── Home.jsx            # Inicio
│   ├── Catalogo.jsx        # Catálogo con buscador, filtros y paginación
│   └── Admin.jsx           # Login + panel de control + formulario de carga
├── components/             # Navbar, Hero, Resumen (tarjeta + modal de compra),
│                           # Universidades, Pagination, botones e íconos SVG
├── hooks/
│   ├── getResumenes.jsx        # Trae los resúmenes desde Firestore
│   ├── getSearchFilters.jsx    # Búsqueda y filtros por universidad
│   ├── getPagination.jsx       # Paginación
│   ├── getHandleForm.jsx       # Estado del formulario de carga
│   └── getAuthAdmin.jsx        # Sesión del administrador
├── service/
│   └── handleDelete.js     # Confirmación y borrado de un resumen
├── firebase.js             # Conexión a Firebase y funciones de lectura/escritura
├── App.jsx                 # Rutas
└── main.jsx
public/
├── materia/                # Portadas de cada materia
└── *.png                   # Logo, imagen del hero y logos de universidades
```

## 🗄️ Modelo de datos

Cada resumen se guarda en la colección `resumenes` de Firestore:

```js
{
  title: "Macroeconomía",
  uni: "Universidad Siglo 21",
  price: 5000,
  año: "2026",
  url: "/materia/macroeconomia.png",   // portada
  urlPDF: "https://...",               // link al PDF
  contenido: {                          // módulos → temas
    "Módulo 1": ["Tema A", "Tema B"],
    "Módulo 2": ["Tema C"]
  }
}
```

## 🚀 Cómo correrlo en local

Necesitás [Node.js](https://nodejs.org/) 18 o superior.

```bash
git clone https://github.com/SalvaZum/resumo-frontend.git
cd resumo-frontend
npm install
```

Creá un archivo `.env` en la raíz con la URL del backend de pagos:

```env
VITE_BACKEND_URL=https://url-de-tu-backend
```

Y levantá el servidor:

```bash
npm run dev
```

> El catálogo y el panel funcionan sin el backend. Solo el botón de pago lo necesita.

### Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Versión de producción en `dist/` |
| `npm run preview` | Sirve la versión de producción |
| `npm run lint` | Revisa el código con ESLint |

## 💳 Backend de pagos

El frontend no procesa pagos. Envía el `id` del resumen a `POST {VITE_BACKEND_URL}/create_preference`, que debe devolver el `init_point` de Mercado Pago. El frontend redirige ahí solo si la URL es de Mercado Pago.

## 🌐 Deploy

Está preparado para **Vercel**. `vercel.json` redirige todas las rutas a `index.html` para que React Router funcione al recargar la página o entrar directo a `/catalogo`. Acordate de cargar `VITE_BACKEND_URL` en las variables de entorno del proyecto en Vercel.

## 👤 Autor

**Salvador Zumstein** · [GitHub](https://github.com/SalvaZum)
