# Tecnosoftware Challenge

Proyecto compuesto por:

- Backend API en Laravel
- Frontend en React + Vite
- Base de datos MySQL
- Entorno Dockerizado con Docker Compose

---

# Requisitos

Antes de comenzar asegúrate de tener instalado:

- Docker
- Docker Compose

---

# Clonar el proyecto

```bash
git clone <URL_DEL_REPOSITORIO>
```

Ingresar al proyecto:

```bash
cd mi-proyecto
```

---

# Configuración de variables de entorno

## Backend Laravel

Ingresar a:

```bash
cd laravel-app-api
```

Copiar el archivo de ejemplo:

```bash
cp .env.example .env
```

---

## Frontend React

Ingresar a:

```bash
cd ../react-app
```

Copiar el archivo de ejemplo:

```bash
cp .env.example .env
```

---

# Levantar el proyecto

Volver a la raíz del proyecto:

```bash
cd ..
```

Construir y levantar los contenedores:

```bash
docker-compose up --build
```

---

# ¿Qué hace automáticamente Docker?

Al iniciar el contenedor Laravel:

- instala dependencias Composer
- genera la APP_KEY
- espera a que MySQL esté disponible
- ejecuta migraciones
- ejecuta seeders

Comando ejecutado automáticamente:

```bash
php artisan migrate:fresh --seed
```

---

# URLs del proyecto

## Frontend React

```txt
http://localhost:5173
```

## Backend Laravel API

```txt
http://localhost:8000
```

---

# Detener contenedores

```bash
docker-compose down
```

---

# Reiniciar completamente el entorno

Esto elimina contenedores, volúmenes y base de datos:

```bash
docker-compose down -v
docker-compose up --build
```

---

# Servicios incluidos

| Servicio | Puerto |
|---|---|
| React | 5173 |
| Laravel API | 8000 |
| MySQL | 3306 |

---

# Notas

- El proyecto está configurado para desarrollo local.
- Las migraciones y seeders se ejecutan automáticamente al iniciar.
- La base de datos se reinicia al usar:

```bash
docker-compose down -v
```