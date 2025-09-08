import { useEffect, useCallback } from 'react';
import LoggerService from '../LoggerService';

/**
 * React hook for using Universal Logger
 * @param {string} category - Default category for logs from this component
 * @returns {Object} Logger methods and utilities
 */
export const useUniversalLogger = (category = 'App') => {
  // Logger methods with category pre-filled
  const debug = useCallback((message, data) => {
    return LoggerService.debug(category, message, data);
  }, [category]);

  const info = useCallback((message, data) => {
    return LoggerService.info(category, message, data);
  }, [category]);

  const warn = useCallback((message, data) => {
    return LoggerService.warn(category, message, data);
  }, [category]);

  const error = useCallback((message, data) => {
    return LoggerService.error(category, message, data);
  }, [category]);

  // Generic log method
  const log = useCallback((level, message, data) => {
    return LoggerService.log(level, category, message, data);
  }, [category]);

  // Utility methods
  const clearLogs = useCallback(() => {
    return LoggerService.clearLogs();
  }, []);

  const exportLogs = useCallback(() => {
    return LoggerService.exportLogs();
  }, []);

  const getStats = useCallback(() => {
    return LoggerService.getStats();
  }, []);

  // Log component mount/unmount (optional)
  useEffect(() => {
    debug('Component mounted');
    
    return () => {
      debug('Component unmounted');
    };
  }, [debug]);

  return {
    // Logging methods
    debug,
    info,
    warn,
    error,
    log,
    
    // Utility methods
    clearLogs,
    exportLogs,
    getStats,
    
    // Direct access to service
    service: LoggerService
  };
};

export default useUniversalLogger;
