# Pokedex - Backend

Este repositorio contiene la API RESTful para el proyecto Pokedex, construida con [NestJS](https://nestjs.com/) e integración con la base de datos MongoDB.

## Requisitos Previos

Asegúrate de tener instalados los siguientes programas en tu computadora:

1. **[Node.js](https://nodejs.org/)**: Versión 18 o superior recomendada. (Incluye `npm`).
2. **[Docker](https://www.docker.com/products/docker-desktop/)**: Necesario para levantar la base de datos MongoDB sin tener que instalarla localmente de forma nativa. (Debe estar abierto/en ejecución).
3. **[Git](https://git-scm.com/)**: Necesario para clonar el repositorio.

---

## 1. Descargar el Proyecto desde GitHub

Puedes descargar el código fuente a tu computadora mediante las siguientes opciones:

### Opción A: Usando Git (Recomendado)
Abre una terminal en la carpeta donde deseas guardar el proyecto y clona el repositorio:

```bash
git clone <URL_DEL_REPOSITORIO_BACKEND>
```
*(Asegúrate de reemplazar `<URL_DEL_REPOSITORIO_BACKEND>` con la URL real de este proyecto en GitHub).*

Una vez descargado, ingresa a la carpeta del proyecto (donde se encuentra el archivo `docker-compose.yml`):

```bash
cd <nombre-de-la-carpeta>/POKEDEX/Backend/pokedex-api
```
*(Asegúrate de estar en la ruta correcta `\POKEDEX\Backend\pokedex-api` dependiendo de cómo estructuraste el repositorio final).*

### Opción B: Descargando el archivo ZIP
1. Ve a la página principal del repositorio en GitHub.
2. Haz clic en el botón verde **"<> Code"** y selecciona **"Download ZIP"**.
3. Descomprime el archivo descargado.
4. Abre una terminal y navega hasta la carpeta del proyecto ubicada en `\POKEDEX\Backend\pokedex-api`.

---

## 2. Configurar y Levantar el Entorno

Sigue estos pasos para arrancar tanto la base de datos como el servidor API.

### Paso 1: Levantar la base de datos MongoDB
Asegúrate de estar en la raíz del proyecto backend (donde está el archivo `docker-compose.yml`) y ejecuta:

```bash
docker-compose up -d
```
*Nota: Esto creará un contenedor de Docker llamado `pokedex-mongo` ejecutándose en el puerto `27017` en segundo plano.*

### Paso 2: Instalar las dependencias
En la misma terminal, ejecuta:

```bash
npm install
```

### Paso 3: Ejecutar el servidor
Una vez instaladas las dependencias, inicia el servidor de NestJS en modo desarrollo:

```bash
npm run start:dev
```

El backend de la aplicación estará corriendo exitosamente y accesible en **http://localhost:3000/api**.
