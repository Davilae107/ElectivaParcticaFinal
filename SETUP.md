# Instrucciones de Configuración CI/CD

## 1. Configuración de Docker Hub

1. Crea una cuenta en [Docker Hub](https://hub.docker.com)
2. Ve a Account Settings > Security
3. Crea un nuevo Access Token
4. Guarda el token de forma segura

## 2. Configuración de GitHub Secrets

En tu repositorio de GitHub, ve a Settings > Secrets and variables > Actions y agrega:

- **DOCKER_USERNAME**: Tu nombre de usuario de Docker Hub
- **DOCKER_PASSWORD**: El access token de Docker Hub que creaste
- **RENDER_SERVICE_ID**: El ID de tu servicio en Render (ver paso 3)
- **RENDER_API_KEY**: Tu API key de Render (ver paso 3)
- **APP_URL**: La URL de tu aplicación desplegada

## 3. Configuración de Render.com

1. Crea una cuenta en [Render.com](https://render.com)
2. Conecta tu repositorio de GitHub
3. Crea un nuevo Web Service:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node
   - **Plan**: Free (o el que prefieras)
4. En Settings > Environment, agrega:
   - `NODE_ENV=production`
   - `PORT=3000`
5. Copia el Service ID desde la URL del dashboard
6. Ve a Account Settings > API Keys y crea una nueva API key

## 4. Configuración del Repositorio

1. Sube tu código a GitHub:
   ```bash
   git remote add origin https://github.com/tu-usuario/tu-repositorio.git
   git branch -M main
   git push -u origin main
   ```

2. El pipeline se ejecutará automáticamente en cada push a la rama main

## 5. Verificación

Una vez configurado todo:

1. Haz un cambio en el código
2. Commit y push a main
3. Ve a la pestaña Actions en GitHub para ver el pipeline ejecutándose
4. Verifica que la imagen se suba a Docker Hub
5. Confirma que la aplicación se despliegue en Render

## Estructura del Pipeline

1. **Test Stage**: Ejecuta pruebas en Node.js 18.x y 20.x
2. **Build Stage**: Construye imagen Docker y la sube a Docker Hub
3. **Deploy Stage**: Despliega la aplicación en Render

## URLs de Ejemplo

- **Aplicación**: https://tu-app.onrender.com
- **Health Check**: https://tu-app.onrender.com/health
- **Info**: https://tu-app.onrender.com/info
