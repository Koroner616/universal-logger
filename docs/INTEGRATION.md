# Guía de Integración - Universal Logger

## 🚀 Instalación

### Desde NPM/Yarn (Recomendado)
```bash
yarn add @koroner616/universal-logger
# o
npm install @koroner616/universal-logger
```

### Instalación Manual
1. Descarga los archivos de `dist/`
2. Incluye los archivos en tu proyecto:
   - `index.js` - Librería principal
   - `universal-logger.css` - Estilos
   - `sw-logger.js` - Logger para Service Workers

## 📖 Integración por Framework

### React (con Hooks)

```jsx
import { useUniversalLogger, UniversalLogger } from '@koroner616/universal-logger';

function MyComponent() {
  const logger = useUniversalLogger('MyComponent');

  const handleAction = () => {
    logger.info('Action performed', { userId: 123 });
  };

  return (
    <div>
      <button onClick={handleAction}>Do Something</button>
      
      {/* Interfaz del logger */}
      <UniversalLogger position="bottom-right" />
    </div>
  );
}
```

### React (sin Hooks)

```jsx
import { LoggerService, UniversalLogger } from '@koroner616/universal-logger';

class MyComponent extends React.Component {
  handleAction = () => {
    LoggerService.info('MyComponent', 'Action performed');
  };

  render() {
    return (
      <div>
        <button onClick={this.handleAction}>Do Something</button>
        <UniversalLogger position="bottom-left" />
      </div>
    );
  }
}
```

### Vanilla JavaScript

```html
<!-- Incluir CSS -->
<link rel="stylesheet" href="path/to/universal-logger.css">

<!-- Incluir JS -->
<script src="path/to/index.js"></script>

<script>
// Usar el logger
const logger = window.UniversalLogger.LoggerService;

logger.info('App', 'Application started');
logger.error('Network', 'Request failed', { status: 404 });
</script>
```

### Service Worker

```javascript
// En tu service worker
importScripts('path/to/sw-logger.js');

// Usar el logger
self.SWLogger.info('ServiceWorker', 'SW activated');
self.SWLogger.error('ServiceWorker', 'Push notification failed');

// Los logs se enviarán automáticamente al thread principal
```

### Lit Element / Web Components

```javascript
import { LitElement, html } from 'lit';
import { LoggerService } from '@koroner616/universal-logger';

class MyElement extends LitElement {
  connectedCallback() {
    super.connectedCallback();
    LoggerService.info('MyElement', 'Component connected');
  }
  
  handleClick() {
    LoggerService.debug('MyElement', 'Button clicked');
  }
  
  render() {
    return html`
      <button @click="${this.handleClick}">Click me</button>
    `;
  }
}
```

## ⚙️ Configuración Avanzada

### Configurar Límite de Logs

```javascript
// Establecer límite máximo de logs en memoria
LoggerService.setMaxLogs(2000); // Default: 1000
```

### Filtrado por Nivel

```javascript
// Solo mostrar errores y warnings
LoggerService.setLogLevel('warning');

// Niveles disponibles: 'debug', 'info', 'warning', 'error'
```

### Exportar/Importar Logs

```javascript
// Exportar todos los logs
const logsJson = LoggerService.exportLogs();

// Importar logs
LoggerService.importLogs(logsJson);

// Limpiar todos los logs
LoggerService.clearLogs();
```

### Suscribirse a Cambios

```javascript
// Suscribirse a nuevos logs
const unsubscribe = LoggerService.subscribe((newLog) => {
  console.log('New log received:', newLog);
});

// Cancelar suscripción
unsubscribe();
```

## 🎨 Opciones de UI (Componente React)

```jsx
<UniversalLogger 
  position="bottom-right"  // bottom-left, bottom-right, top-left, top-right
  theme="dark"            // light, dark
  maxHeight="400px"       // Altura máxima del panel
  defaultOpen={false}     // Abierto por defecto
  showStats={true}        // Mostrar estadísticas
/>
```

## 🔧 Solución de Problemas

### React no está disponible
Si usas vanilla JS y ves errores sobre React:
- Asegúrate de incluir React como external en tu build
- O usa solo `LoggerService` sin el componente `UniversalLogger`

### Logs no aparecen en Service Worker
- Verifica que `sw-logger.js` esté correctamente importado
- Asegúrate de que el Service Worker esté registrado y activo
- Los logs del SW aparecerán en el thread principal automáticamente

### Rendimiento con muchos logs
- Usa `setMaxLogs()` para limitar la cantidad de logs en memoria
- Considera usar niveles de log apropiados en producción
- Los logs se persisten automáticamente en localStorage

## 📊 Mejores Prácticas

1. **Usa categorías descriptivas**: `logger.info('UserAuth', 'Login successful')`
2. **Incluye datos de contexto**: `logger.error('API', 'Request failed', { url, status })`
3. **Nivel de log apropiado**: Debug para desarrollo, Info/Warning/Error para producción
4. **Limpia logs periódicamente**: En aplicaciones de larga duración
5. **Monitorea el rendimiento**: Con muchos logs, considera reducir la verbosidad

## 🔗 Integración con Herramientas Externas

### Envío a Servidor de Logs
```javascript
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

### Integración con Sentry
```javascript
import * as Sentry from '@sentry/browser';

LoggerService.subscribe((log) => {
  if (log.level === 'error') {
    Sentry.captureException(new Error(log.message), {
      extra: log.data,
      tags: { category: log.category }
    });
  }
});
```
