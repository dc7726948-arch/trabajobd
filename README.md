# Consulta de productos — Comercial DB

Aplicación web académica para consultar los documentos de la colección `productos` de la base de datos `comercial_db` en MongoDB Atlas.

## Funcionalidades

- Conexión a MongoDB Atlas mediante la variable de entorno `MONGODB_URI`.
- Consulta de todos los documentos de `comercial_db.productos`.
- API REST de solo lectura: `GET /api/productos`.
- Tabla HTML con `_id`, `nombre`, `categoria`, `precio`, `stock` y `proveedor`.
- Buscador en la tabla y botón para actualizar los datos.
- Manejo de errores con `try/catch`.

**Importante:** el proyecto no contiene rutas para insertar, modificar ni eliminar documentos. La colección se consulta exclusivamente en modo lectura.

## Requisitos

- Node.js 18 o superior.
- Una cadena de conexión válida a MongoDB Atlas, suministrada por el docente.
- Acceso de red desde el entorno donde se ejecute la aplicación.

## Ejecución local

1. Descarga o clona este repositorio.
2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Crea un archivo llamado `.env` a partir de `.env.example`.
4. En `.env`, reemplaza el valor de `MONGODB_URI` por la cadena de conexión proporcionada para la evaluación. No agregues comillas.
5. Ejecuta:

   ```bash
   npm start
   ```

6. Abre [http://localhost:3000](http://localhost:3000).

## Publicar en GitHub

1. Crea un repositorio nuevo en GitHub.
2. Abre una terminal en la carpeta del proyecto.
3. Ejecuta:

   ```bash
   git init
   git add .
   git commit -m "Proyecto de consulta de productos con MongoDB"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
   git push -u origin main
   ```

4. Verifica que `.env` no aparezca entre los archivos del repositorio. Está excluido por `.gitignore`.

## Despliegue en Vercel

1. Entra a Vercel e inicia sesión con GitHub.
2. Selecciona **Add New → Project** y elige el repositorio.
3. En **Settings → Environment Variables**, crea:
   - **Name:** `MONGODB_URI`
   - **Value:** la cadena de conexión entregada por el docente.
   - **Environment:** Production (y Preview/Development si también los necesitas).
4. Despliega el proyecto. Si modificas las variables de entorno, vuelve a desplegar para que surtan efecto.
5. Abre la URL pública `https://tu-proyecto.vercel.app` y comprueba que aparezcan los productos.

## Rutas disponibles

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Página principal |
| GET | `/api/productos` | Consulta todos los productos |
| GET | `/api/health` | Verifica que el servicio responda |

## Estructura

```text
proyecto-comercial-db/
├── api/
│   └── index.js
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── .env.example
├── .gitignore
├── app.js
├── package.json
├── README.md
├── server.js
└── vercel.json
```

## Solución de problemas

- **No se encontró MONGODB_URI:** comprueba que `.env` exista localmente o que la variable esté configurada en Vercel.
- **Error de conexión:** revisa que la URI sea correcta y que el usuario de base de datos tenga permiso de lectura.
- **MongoDB Atlas no permite la conexión:** revisa Network Access en Atlas y permite el acceso desde el entorno de despliegue según las reglas de la institución/docente.
- **La tabla aparece vacía:** confirma que la base de datos se llame `comercial_db` y la colección `productos`.

## Entrega del parcial

Según la guía del parcial, la entrega en ATENA requiere un único PDF con portada, enlace al repositorio, enlace público de Vercel y capturas de la aplicación funcionando. Para aspirar a 5.0, también se solicita evidencia del despliegue en estado **Ready** y de la variable `MONGODB_URI` configurada (sin mostrar su valor sensible).
