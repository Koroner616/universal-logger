import React from 'react';

// Niveles de log disponibles
export type LogLevel = 'debug' | 'info' | 'warning' | 'error';

// Estructura de un log individual
export interface LogEntry {
  id: string;
  timestamp: number;
  level: LogLevel;
  category: string;
  message: string;
  data?: any;
}

// Estadísticas de logs
export interface LogStats {
  total: number;
  byLevel: Record<LogLevel, number>;
  byCategory: Record<string, number>;
}

// Configuración del logger
export interface LoggerConfig {
  maxLogs?: number;
  persistToStorage?: boolean;
  storageKey?: string;
}

// Props del componente UniversalLogger
export interface UniversalLoggerProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  theme?: 'light' | 'dark';
  maxHeight?: string;
  initiallyOpen?: boolean;
  showStats?: boolean;
}

// Interface del servicio de logging
export interface ILoggerService {
  // Métodos principales de logging
  debug(category: string, message: string, data?: any): void;
  info(category: string, message: string, data?: any): void;
  warning(category: string, message: string, data?: any): void;
  error(category: string, message: string, data?: any): void;
  log(level: LogLevel, category: string, message: string, data?: any): void;

  // Gestión de logs
  getLogs(): LogEntry[];
  clearLogs(): void;
  exportLogs(): string;
  importLogs(jsonString: string): void;

  // Configuración
  setMaxLogs(max: number): void;
  getMaxLogs(): number;
  setLogLevel(level: LogLevel): void;
  getLogLevel(): LogLevel;

  // Estadísticas
  getStats(): LogStats;

  // Subscripciones
  subscribe(callback: (log: LogEntry) => void): () => void;
  unsubscribeAll(): void;

  // Filtrado
  filterLogs(filters: {
    level?: LogLevel;
    category?: string;
    search?: string;
  }): LogEntry[];
}

// Hook personalizado para usar el logger
export interface UseUniversalLoggerReturn {
  debug(message: string, data?: any): void;
  info(message: string, data?: any): void;
  warning(message: string, data?: any): void;
  error(message: string, data?: any): void;
  log(level: LogLevel, message: string, data?: any): void;
}

// Exportaciones principales
export declare const LoggerService: ILoggerService;

export declare function useUniversalLogger(category: string): UseUniversalLoggerReturn;

export declare const UniversalLogger: React.FC<UniversalLoggerProps>;

// Exportación por defecto
declare const UniversalLoggerLib: {
  LoggerService: ILoggerService;
  UniversalLogger: React.FC<UniversalLoggerProps>;
  useUniversalLogger: typeof useUniversalLogger;
};

export default UniversalLoggerLib;

// Para Service Workers
export declare namespace SWLogger {
  function debug(category: string, message: string, data?: any): void;
  function info(category: string, message: string, data?: any): void;
  function warning(category: string, message: string, data?: any): void;
  function error(category: string, message: string, data?: any): void;
}
