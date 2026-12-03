# 🐾 Shimeji Desktop / Browser Companion

Un personaje interactivo estilo **Shimeji** creado con JavaScript, HTML y CSS que puede ejecutarse tanto como aplicación de escritorio (Electron) como extensión de navegador.

## 📋 Requisitos previos

* **Para escritorio:** Tener instalado [Node.js](https://nodejs.org) (incluye `npm`).
* **Para navegador:** Google Chrome, Microsoft Edge u otro navegador basado en Chromium.

## 🚀 Instalación y uso

### Opción 1: Como aplicación de escritorio (Windows)
1. Descarga o clona este repositorio en tu computadora.
2. Abre una terminal dentro de la carpeta del proyecto e instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el Shimeji haciendo doble clic en **`IniciarShimeji.vbs`** o ejecutando:
   ```bash
   npm start
   ```

### Opción 2: Como extensión de navegador
1. Abre tu navegador y ve a `chrome://extensions/` (o `edge://extensions/`).
2. Activa el **Modo de desarrollador** (*Developer mode*) en la esquina superior derecha.
3. Haz clic en **Cargar descomprimida** (*Load unpacked*) y selecciona la carpeta de este proyecto.

## 📁 Estructura del proyecto

* `main.js` / `renderer.js`: Lógica principal y renderizado de la ventana de escritorio.
* `content.js`: Script de animación e interacción del personaje (con gráficos integrados).
* `manifest.json`: Configuración para cargar el proyecto como extensión de navegador.
* `index.html` / `style.css`: Estructura y estilos visuales del Shimeji.
* `IniciarShimeji.vbs`: Acceso directo para iniciar el programa en Windows sin mostrar la consola.
* `package.json`: Lista de dependencias del proyecto.
