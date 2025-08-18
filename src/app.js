const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Ruta principal - Hola Mundo
app.get('/', (req, res) => {
  res.json({
    message: 'Hola Mundo!',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Ruta de salud para el health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Aplicación funcionando correctamente'
  });
});

// Ruta para obtener información de la aplicación
app.get('/info', (req, res) => {
  res.json({
    name: 'Hola Mundo App',
    version: '1.0.0',
    description: 'Aplicación web simple con CI/CD',
    author: 'Emilio'
  });
});

// Middleware para manejar rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    message: 'La ruta solicitada no existe'
  });
});

// Iniciar servidor solo si este archivo es ejecutado directamente
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
  });
}

module.exports = app;
