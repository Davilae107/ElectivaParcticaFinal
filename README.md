# Hola Mundo App

Una aplicación web simple desarrollada en Node.js con Express que implementa CI/CD completo.

## 🚀 Características

- **Aplicación Web**: Servidor Express con endpoints RESTful
- **Pruebas Unitarias**: Suite completa de tests con Jest y Supertest
- **Dockerización**: Contenedor Docker optimizado para producción
- **CI/CD**: Pipeline automatizado con GitHub Actions
- **Despliegue**: Automatizado en Render.com

## 📋 Requisitos

- Node.js 18+ 
- npm
- Docker (opcional)

## 🛠️ Instalación y Uso

### Desarrollo Local

```bash
# Clonar el repositorio
git clone <repository-url>
cd hola-mundo-app

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Ejecutar en producción
npm start
```

### Con Docker

```bash
# Construir la imagen
docker build -t hola-mundo-app .

# Ejecutar el contenedor
docker run -p 3000:3000 hola-mundo-app
```

## 🧪 Pruebas

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas en modo watch
npm run test:watch
```

## 📡 Endpoints API

- `GET /` - Mensaje de Hola Mundo
- `GET /health` - Health check de la aplicación
- `GET /info` - Información de la aplicación

## 🔧 CI/CD Pipeline

El pipeline automatizado incluye:

1. **Test Stage**: Ejecuta pruebas unitarias en múltiples versiones de Node.js
2. **Build Stage**: Construye y sube imagen Docker a Docker Hub
3. **Deploy Stage**: Despliega automáticamente en Render.com

## 🌐 Variables de Entorno Necesarias

Para GitHub Actions, configura estos secrets:

- `DOCKER_USERNAME`: Usuario de Docker Hub
- `DOCKER_PASSWORD`: Contraseña/Token de Docker Hub
- `RENDER_SERVICE_ID`: ID del servicio en Render
- `RENDER_API_KEY`: API Key de Render
- `APP_URL`: URL de la aplicación desplegada

## 📄 Licencia

MIT

## 👨‍💻 Autor

Emilio
