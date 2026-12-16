# MOODSIC

**Moodsic** es una aplicación web diseñada para descubrir y generar playlists personalizadas según la **actividad** que estés realizando y el **momento del día** en el que te encuentres.

A partir de una base de datos con **más de 80.000 canciones**, el sistema filtra y selecciona pistas combinando dos parámetros musicales clave:
- **Valence**: indica la emoción o positividad musical que transmite una canción.
- **BPM (Beats Per Minute)**: determina el ritmo o velocidad de la canción, permitiendo diferenciar emociones con valence similar (por ejemplo, una canción enérgica/enojada de una melancólica).

Al generarse o cargarse una playlist, cada canción se vincula con la **API de Deezer** para obtener la portada del álbum y un **sample de audio de 30 segundos** (cuando está disponible), que puede reproducirse directamente desde la interfaz.

---

## Capturas de pantalla

### Inicio (`index.html`)
Pantalla principal con la explicación del funcionamiento, 3 playlists de ejemplo y el formulario de contacto.

![Pantalla de inicio de Moodsic](docs/images/inicio.jpg)

### Generar playlist (`generar.html`)
Configuración de nombre, momento del día, actividad y nivel de precisión antes de generar una playlist:

![Pantalla de generación de playlist](docs/images/generar-inicio.png)

Vista con una playlist generada, portadas y reproductor de samples de Deezer, junto con las opciones de **Reroll** y **Eliminar**:

![Playlist generada en Moodsic](docs/images/generar-playlist.jpg)

---

## Frontend

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Nginx](https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white)

- **Tecnologías**: HTML, CSS y JavaScript vanilla (ES Modules).
- **Servidor / Despliegue**: `nginx:alpine` exponiendo el puerto **8080** (`8080:80`).

### Vistas principales

1. **Inicio (`frontend/index.html`)**:
   - Presenta una introducción al funcionamiento de Moodsic basada en `valence` y `BPM`.
   - Muestra **3 playlists de ejemplo** con reproducción de samples integrada.
   - Incluye un **formulario de contacto** (gestionado mediante Formspree) para enviar mensajes por correo electrónico a la cuenta de la página.

2. **Generar (`frontend/generar.html`)**:
   - Permite ingresar un nombre para la playlist, elegir el **momento del día** (Mañana, Tarde, Noche, Madrugada) y seleccionar una **actividad** (Viaje, Estudiar, Jugar, Cocinar, Pesas, Cardio, Fiesta, Coding, Leer, Relax, Limpieza, Melancolía, Desahogo).
   - Cuenta con un control de **Precisión** (`Preciso`, `Variado`, `Experimental`) que ajusta el margen de búsqueda del parámetro `valence`.
   - **Mecánica de Reroll**: si la playlist generada no convence al usuario, puede presionar el botón **Reroll** para regenerar inmediatamente otra selección de canciones manteniendo la misma configuración de actividad y horario. También dispone de un botón para **eliminar** la playlist generada.

3. **Playlist (`frontend/playlist.html`)**:
   - Muestra **10 playlists aleatorias** generadas previamente y guardadas en la base de datos por la comunidad, listas para explorar y escuchar sus samples.

### Estructura del Frontend

```text
frontend/
├── index.html
├── generar.html
├── playlist.html
├── dockerfile
├── docker-compose.yml
├── assets/          # Logo, favicons y portada por defecto
├── styles/          # Hojas de estilo por vista y reproductor
└── scripts/
    ├── fetch.js       # Comunicación con la API del backend (puerto 6767)
    ├── reproductor.js # Reproducción de samples de 30s y renderizado de canciones
    ├── index.js       # Lógica de la vista Inicio
    ├── generar.js     # Lógica de filtros, precisión, generación, reroll y borrado
    └── playlist.js    # Carga de playlists aleatorias de la comunidad
```

---

## Backend

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/pg_/_PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Deezer](https://img.shields.io/badge/Deezer_API-A238FF?style=for-the-badge&logo=deezer&logoColor=white)

- **Tecnologías**: Node.js (ES Modules), Express, `pg` (cliente PostgreSQL), `cors` y la **API pública de Deezer**.
- **Puerto**: **6767**.

### Arquitectura modular

El backend sigue una estructura en capas orientada a entidades:

```text
app.js  ──▶  <entidad>/router.js  ──▶  service.playlist.js (lógica de negocio)  ──▶  db/ (PostgreSQL)
```

1. **Inicialización (`backend/app.js`)**:
   - Configura Express en el puerto `6767`, habilita `express.json()` y `cors()`, y registra los routers de cada entidad (`/actividades`, `/horas`, `/playlists`).

2. **Routers por entidad**:
   - `backend/actividades/router.js` (`GET /actividades`): obtiene el catálogo de actividades disponibles desde PostgreSQL.
   - `backend/horas/router.js` (`GET /horas`): obtiene los momentos del día disponibles desde PostgreSQL.
   - `backend/playlist/router.js`: expone los endpoints para gestionar playlists:
     - `GET /playlists`: devuelve playlists generadas de la comunidad.
     - `POST /playlists`: genera y guarda una nueva playlist según `actividad`, `hora`, `nombre` y `valenceRange` (acotado entre `0.05` y `0.15`).
     - `PUT /playlists/:id`: aplica la mecánica de **Reroll** sobre una playlist existente.
     - `DELETE /playlists/:id`: elimina una playlist por su `id`.

3. **Servicio de Playlists (`backend/playlist/service.playlist.js`)**:
   - Centraliza la creación, consulta, *reroll*, eliminación y el enriquecimiento de canciones con la **API de Deezer**.

### Integración con la API de Deezer, reintentos y vencimiento de samples

Para evitar consultar a Deezer por las +80.000 canciones de forma anticipada, la sincronización se realiza **bajo demanda** cada vez que una playlist es generada o consultada:

- **Consulta y guardado en base de datos**: si una canción aún no tiene registro de sincronización (`deezer_sync_at` vacío), el servicio consulta `https://api.deezer.com` (por `deezer_id` si ya existe, o buscando por artista principal y título) para obtener `deezer_id`, `portada_url` y `preview_url` (sample de 30 segundos), y los persiste en PostgreSQL junto con el timestamp `deezer_sync_at`.
- **Reintentos ante fallos**: si la petición a la API de Deezer falla (error de red o respuesta HTTP no exitosa), no se actualiza `deezer_sync_at`. De esta forma, la canción queda pendiente en la base de datos y **se vuelve a reintentar automáticamente** la próxima vez que sea seleccionada en una playlist.
- **Renovación por vencimiento de sample**: las URLs de *preview* de Deezer contienen un parámetro de expiración (`exp`). Antes de devolver las canciones, el servicio verifica si el timestamp del sample ya venció respecto a la hora actual; en caso afirmativo, vuelve a consultar a Deezer para renovar la URL del sample y actualizarla en la base de datos.

### Estructura del Backend

```text
backend/
├── app.js
├── package.json
├── Dockerfile
├── docker-compose.yml
├── actividades/
│   └── router.js
├── horas/
│   └── router.js
├── playlist/
│   ├── router.js
│   └── service.playlist.js
└── db/
    ├── pool.js
    ├── 01_schema.sql
    ├── 02_seed.sql
    ├── canciones.csv
    └── queries/
```

---

## Base de datos

![PostgreSQL](https://img.shields.io/badge/PostgreSQL_16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

- **Motor**: **PostgreSQL** (versión 16).
- **Archivos de inicialización**:
  - `backend/db/01_schema.sql`: define las tablas, secuencias, claves primarias y relaciones (foreign keys).
  - `backend/db/02_seed.sql`: precarga el catálogo de **13 actividades**, los **4 momentos del día** e importa masivamente las **+80.000 canciones** desde `backend/db/canciones.csv` mediante `COPY`.

### Modelo de datos

| Tabla | Descripción | Campos principales |
| :--- | :--- | :--- |
| **`actividad`** | Catálogo de actividades con sus parámetros musicales base. | `id`, `nombre`, `valence`, `bpm` |
| **`hora`** | Momentos del día con modificadores que ajustan la actividad. | `id`, `nombre`, `valence_mod`, `bpm_mod`, `hora_inicio`, `hora_fin` |
| **`cancion`** | Catálogo de canciones (+80.000) y caché de sincronización con Deezer. | `id`, `titulo`, `artista`, `bpm`, `duracion_seg`, `valence`, `genero`, `deezer_id`, `portada_url`, `preview_url`, `deezer_sync_at` |
| **`playlist`** | Playlists generadas con sus parámetros calculados. | `id`, `nombre`, `actividad_id` (FK), `hora_dia_id` (FK), `valence_calc`, `bpm_cal`, `fecha_creacion` |
| **`playlist_cancion`** | Tabla intermedia (N:M) que vincula playlists y canciones. | `playlist_id` (PK/FK), `cancion_id` (PK/FK) |

### Diagrama de relaciones entre tablas

```mermaid
erDiagram
    actividad ||--o{ playlist : "actividad_id"
    hora ||--o{ playlist : "hora_dia_id"
    playlist ||--o{ playlist_cancion : "playlist_id"
    cancion ||--o{ playlist_cancion : "cancion_id"

    actividad {
        int id PK
        varchar nombre
        float valence
        int bpm
    }

    hora {
        int id PK
        varchar nombre
        float valence_mod
        int bpm_mod
        int hora_inicio
        int hora_fin
    }

    playlist {
        int id PK
        varchar nombre
        int actividad_id FK
        int hora_dia_id FK
        float valence_calc
        int bpm_cal
        date fecha_creacion
    }

    playlist_cancion {
        int playlist_id PK, FK
        int cancion_id PK, FK
    }

    cancion {
        int id PK
        text titulo
        text artista
        int bpm
        int duracion_seg
        float valence
        varchar genero
        bigint deezer_id
        text portada_url
        text preview_url
        timestamptz deezer_sync_at
    }
```

---

## Despliegue con Docker

![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

El proyecto está completamente dockerizado y cuenta con archivos `docker-compose.yml` independientes para **frontend** (`frontend/docker-compose.yml`) y **backend + base de datos** (`backend/docker-compose.yml`), además de un `docker-compose.yml` general en la raíz que los incluye a ambos.

### 1. Configurar variables de entorno

Antes de levantar el backend y la base de datos, creá el archivo `backend/.env` con las credenciales de PostgreSQL (es requerido por `backend/docker-compose.yml`):

```env
POSTGRES_USER=poebase
POSTGRES_PASSWORD=tu_password
POSTGRES_DB=moodsic
POSTGRES_HOST=db
POSTGRES_PORT=5432
```

### 2. Levantar todo el proyecto (Frontend + Backend + PostgreSQL)

Desde la raíz del repositorio:

```bash
docker compose up --build -d
```

### 3. Levantar los servicios por separado

- **Solo Backend y Base de datos** (puerto `6767` y `5432`):

```bash
cd backend
docker compose up --build -d
```

- **Solo Frontend** (puerto `8080`):

```bash
cd frontend
docker compose up --build -d
```

### 4. Detener los contenedores

```bash
docker compose down
```

> Si necesitás reiniciar la base de datos desde cero (volviendo a ejecutar `01_schema.sql` y `02_seed.sql`), agregá `-v` para eliminar el volumen `datos_moodsic`:
>
> ```bash
> docker compose down -v
> ```

### URLs disponibles

- **Frontend (Nginx)**: `http://localhost:8080`
- **Backend (Express API)**: `http://localhost:6767`
- **PostgreSQL**: `localhost:5432`
