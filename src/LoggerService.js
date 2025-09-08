/**
 * Universal Logger Service
 * Framework-agnostic logging service that works with React, Lit Element, Vanilla JS, etc.
 */

class UniversalLoggerService {
  constructor() {
    this.logs = [];
    this.maxLogs = 1000;
    this.subscribers = new Set();
    this.filters = {
      level: null, // 'debug', 'info', 'warn', 'error'
      category: null,
      search: ''
    };
    
    // Storage key for persistence
    this.storageKey = 'universal-logger-logs';
    
    // Load persisted logs
    this.loadFromStorage();
    
    // Make it globally available
    if (typeof window !== 'undefined') {
      window.UniversalLogger = this;
    }
  }

  /**
   * Subscribe to log updates
   * @param {Function} callback - Callback function to receive log updates
   */
  subscribe(callback) {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  /**
   * Notify all subscribers of log updates
   */
  notifySubscribers() {
    this.subscribers.forEach(callback => {
      try {
        callback(this.getFilteredLogs());
      } catch (error) {
        console.error('Error in logger subscriber:', error);
      }
    });
  }

  /**
   * Add a log entry
   * @param {string} level - Log level ('debug', 'info', 'warn', 'error')
   * @param {string} category - Log category/namespace
   * @param {string} message - Log message
   * @param {any} data - Additional data
   */
  log(level, category, message, data = null) {
    const logEntry = {
      id: Date.now() + Math.random(),
      timestamp: new Date().toISOString(),
      level: level.toLowerCase(),
      category,
      message,
      data,
      stack: level === 'error' ? new Error().stack : null
    };

    // Add to logs array
    this.logs.unshift(logEntry);
    
    // Maintain max logs limit
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(0, this.maxLogs);
    }

    // Also log to console with appropriate level
    const consoleMethod = console[level] || console.log;
    const logArgs = [`[${category}] ${message}`];
    if (data) {
      logArgs.push(data);
    }
    consoleMethod.apply(console, logArgs);

    // Persist to storage
    this.saveToStorage();
    
    // Notify subscribers
    this.notifySubscribers();
    
    return logEntry;
  }

  /**
   * Debug level logging
   */
  debug(category, message, data) {
    return this.log('debug', category, message, data);
  }

  /**
   * Info level logging
   */
  info(category, message, data) {
    return this.log('info', category, message, data);
  }

  /**
   * Warning level logging
   */
  warn(category, message, data) {
    return this.log('warn', category, message, data);
  }

  /**
   * Error level logging
   */
  error(category, message, data) {
    return this.log('error', category, message, data);
  }

  /**
   * Get filtered logs based on current filters
   */
  getFilteredLogs() {
    let filteredLogs = [...this.logs];

    // Filter by level
    if (this.filters.level) {
      filteredLogs = filteredLogs.filter(log => log.level === this.filters.level);
    }

    // Filter by category
    if (this.filters.category) {
      filteredLogs = filteredLogs.filter(log => 
        log.category.toLowerCase().includes(this.filters.category.toLowerCase())
      );
    }

    // Filter by search
    if (this.filters.search) {
      const searchTerm = this.filters.search.toLowerCase();
      filteredLogs = filteredLogs.filter(log => 
        log.message.toLowerCase().includes(searchTerm) ||
        log.category.toLowerCase().includes(searchTerm) ||
        (log.data && JSON.stringify(log.data).toLowerCase().includes(searchTerm))
      );
    }

    return filteredLogs;
  }

  /**
   * Set filters
   */
  setFilters(newFilters) {
    this.filters = { ...this.filters, ...newFilters };
    this.notifySubscribers();
  }

  /**
   * Clear all logs
   */
  clearLogs() {
    this.logs = [];
    this.saveToStorage();
    this.notifySubscribers();
  }

  /**
   * Set maximum number of logs to keep
   */
  setMaxLogs(maxLogs) {
    this.maxLogs = maxLogs;
    if (this.logs.length > maxLogs) {
      this.logs = this.logs.slice(0, maxLogs);
      this.saveToStorage();
      this.notifySubscribers();
    }
  }

  /**
   * Export logs as JSON
   */
  exportLogs() {
    return JSON.stringify(this.logs, null, 2);
  }

  /**
   * Import logs from JSON
   */
  importLogs(jsonLogs) {
    try {
      const importedLogs = JSON.parse(jsonLogs);
      this.logs = importedLogs;
      this.saveToStorage();
      this.notifySubscribers();
      return true;
    } catch (error) {
      console.error('Failed to import logs:', error);
      return false;
    }
  }

  /**
   * Save logs to localStorage
   */
  saveToStorage() {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        // Only save last 100 logs to storage to avoid size issues
        const logsToSave = this.logs.slice(0, 100);
        window.localStorage.setItem(this.storageKey, JSON.stringify(logsToSave));
      } catch (error) {
        console.warn('Failed to save logs to localStorage:', error);
      }
    }
  }

  /**
   * Load logs from localStorage
   */
  loadFromStorage() {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        const savedLogs = window.localStorage.getItem(this.storageKey);
        if (savedLogs) {
          this.logs = JSON.parse(savedLogs);
        }
      } catch (error) {
        console.warn('Failed to load logs from localStorage:', error);
      }
    }
  }

  /**
   * Get statistics about logs
   */
  getStats() {
    const stats = {
      total: this.logs.length,
      byLevel: {
        debug: 0,
        info: 0,
        warn: 0,
        error: 0
      },
      byCategory: {}
    };

    this.logs.forEach(log => {
      stats.byLevel[log.level] = (stats.byLevel[log.level] || 0) + 1;
      stats.byCategory[log.category] = (stats.byCategory[log.category] || 0) + 1;
    });

    return stats;
  }
}

// Create singleton instance
const loggerInstance = new UniversalLoggerService();

export default loggerInstance;
