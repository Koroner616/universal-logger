// Importar el servicio principal (es default export)
import LoggerService from './LoggerService';

// Importar componentes React
import UniversalLogger from './UniversalLogger';
import { useUniversalLogger } from './hooks/useUniversalLogger';

// Importar estilos
import './UniversalLogger.css';

// Exportaciones para módulos ES6
export { LoggerService, UniversalLogger, useUniversalLogger };

// Exportación por defecto para UMD
const UniversalLoggerLib = {
  LoggerService,
  UniversalLogger,
  useUniversalLogger
};

export default UniversalLoggerLib;

// Para uso global en navegador
if (typeof window !== 'undefined') {
  window.UniversalLogger = UniversalLoggerLib;
}
