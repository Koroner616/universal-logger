# 📊 Universal Logger

<div align="center">

**Sistema de logging universal que funciona con React, Lit Element, vanilla JavaScript, y Service Workers.**

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/Koroner616/universal-logger)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![React](https://img.shields.io/badge/react-%E2%9C%93-61dafb.svg)](https://reactjs.org/)
[![Vanilla JS](https://img.shields.io/badge/vanilla%20js-%E2%9C%93-f7df1e.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Service Worker](https://img.shields.io/badge/service%20worker-%E2%9C%93-4285f4.svg)](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

</div>

## 🎯 Características Principales

- ✅ **Framework Agnostic**: Funciona con cualquier framework o vanilla JS  
- ✅ **Service Worker Compatible**: Logging desde Service Workers con sincronización automática  
- ✅ **Niveles de Log**: Debug, Info, Warning, Error con codificación por colores  
- ✅ **Categorización**: Organiza logs por categorías para mejor filtrado  
- ✅ **Persistencia**: Guarda logs en localStorage automáticamente  
- ✅ **Filtrado Avanzado**: Filtra por nivel, categoría o búsqueda de texto  
- ✅ **Estadísticas**: Muestra conteos por nivel y categoría  
- ✅ **Exportación**: Exporta/importa logs en formato JSON  
- ✅ **UI Responsive**: Interfaz adaptable para móviles  
- ✅ **Modo Oscuro**: Soporte para temas claro y oscuro  
- ✅ **Tiempo Real**: Actualizaciones en vivo via subscripciones  
- ✅ **UMD Build**: Compatible con navegadores y Node.js  

## 🚀 Instalación Rápida

```bash
# Con yarn
yarn add @koroner616/universal-logger

# Con npm
npm install @koroner616/universal-logger
```

## 💡 Uso Básico

### React con Hooks

```jsx
import { useUniversalLogger, UniversalLogger } from '@koroner616/universal-logger';

function MyComponent() {
  const logger = useUniversalLogger('MyComponent');

  const handleClick = () => {
    logger.info('Button clicked!', { timestamp: Date.now() });
  };

  return (
    <div>
      <button onClick={handleClick}>Click me</button>
      
      {/* Interfaz del logger con tema oscuro */}
      <UniversalLogger position="bottom-right" theme="dark" />
    </div>
  );
}
```

### Vanilla JavaScript

```html
<script src="./node_modules/@koroner616/universal-logger/dist/index.js"></script>
<link rel="stylesheet" href="./node_modules/@koroner616/universal-logger/dist/universal-logger.css">

<script>
  const logger = window.UniversalLogger.LoggerService;
  
  logger.info('App', 'Application started');
  logger.error('Network', 'Failed to fetch data', { url: '/api/data' });
</script>
```

### Service Worker

```javascript
// Importar en el Service Worker
importScripts('./node_modules/@koroner616/universal-logger/dist/sw-logger.js');

// Los logs del SW se envían automáticamente al hilo principal
self.SWLogger.info('ServiceWorker', 'SW initialized');
self.SWLogger.error('ServiceWorker', 'Error processing notification');
```

## 🎨 Interfaz Visual

El Universal Logger incluye una interfaz visual completa con:

- **Panel Colapsible**: Minimiza/maximiza la interfaz
- **Filtros Múltiples**: Por nivel, categoría y texto
- **Vista de Estadísticas**: Conteos en tiempo real
- **Tema Personalizable**: Claro/Oscuro con detección automática
- **Posicionamiento Flexible**: Esquinas de pantalla configurables
- **Responsive**: Optimizado para móviles y escritorio

## 📖 Documentación Completa

- **[Guía de Integración](docs/INTEGRATION.md)** - Integración específica por framework
- **[Ejemplos](examples/)** - Ejemplos completos de React y Vanilla JS
- **[API Reference](docs/API.md)** - Documentación completa de la API
- **[Changelog](CHANGELOG.md)** - Historial de versiones

## 🔧 API Principal

```javascript
const logger = LoggerService; // o useUniversalLogger('Category')

// Métodos de logging
logger.debug('Category', 'Debug message', optionalData);
logger.info('Category', 'Info message', optionalData);  
logger.warning('Category', 'Warning message', optionalData);
logger.error('Category', 'Error message', optionalData);

// Gestión de logs
logger.clearLogs();
logger.exportLogs(); // Returns JSON string
logger.importLogs(jsonString);
logger.setMaxLogs(2000);

// Suscripciones
const unsubscribe = logger.subscribe((newLog) => {
  console.log('New log:', newLog);
});
```

## 🎯 Casos de Uso

### 🔍 Debug en Desarrollo
- Seguimiento detallado de flujos de aplicación
- Debugging de Service Workers
- Monitoreo de estado de componentes

### 📊 Monitoreo en Producción  
- Captura de errores no manejados
- Análisis de comportamiento de usuarios
- Debugging remoto con exportación de logs

### 🧪 Testing y QA
- Logs detallados para pruebas
- Exportación de sesiones de testing
- Validación de flujos complejos

## 🏗️ Build desde el Código Fuente

```bash
# Clonar el repositorio
git clone https://github.com/Koroner616/universal-logger.git
cd universal-logger

# Instalar dependencias
yarn install

# Build de producción
yarn build

# Build con watch mode
yarn build:watch
```

## 🌟 Ejemplos Avanzados

### Integración con Error Boundaries (React)

```jsx
import { LoggerService } from '@koroner616/universal-logger';

class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    LoggerService.error('ErrorBoundary', 'React Error Boundary triggered', {
      error: error.message,
      stack: error.stack,
      errorInfo
    });
  }
}
```

### Logging Condicional

```javascript
const logger = useUniversalLogger('MyComponent');

// Solo en desarrollo
if (process.env.NODE_ENV === 'development') {
  logger.debug('Debug info', { devData: true });
}

// Solo errores en producción
if (level === 'error' || process.env.NODE_ENV === 'development') {
  logger[level]('Category', message, data);
}
```

### Integración con Servicios Externos

```javascript
// Envío automático a servidor de logs
LoggerService.subscribe((log) => {
  if (log.level === 'error') {
    fetch('/api/logs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(log)
    });
  }
});
```

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una feature branch (`git checkout -b feature/amazing-feature`)
3. Commit tus cambios (`git commit -m 'Add amazing feature'`)  
4. Push a la branch (`git push origin feature/amazing-feature`)
5. Abre un Pull Request

## 📄 Licencia

MIT © Ismael Balaguer

---

<div align="center">
  <strong>Hecho con ❤️ por <a href="https://github.com/Koroner616">Ismael Balaguer</a></strong>
</div>
