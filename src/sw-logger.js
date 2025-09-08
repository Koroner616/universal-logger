// Simplified Logger for Service Worker Environment
// This logger works in Service Worker context where DOM is not available

class SWLogger {
  constructor() {
    this.logs = [];
    this.maxLogs = 100; // Limit for memory in SW
  }

  log(level, category, message, data = null) {
    const logEntry = {
      id: Date.now() + '-' + Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      level,
      category,
      message,
      data: data ? JSON.parse(JSON.stringify(data)) : null
    };

    this.logs.push(logEntry);
    
    // Keep only last maxLogs entries
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs);
    }

    // Console output for immediate debugging
    const consoleMethod = console[level] || console.log;
    const dataStr = data ? ` | ${JSON.stringify(data)}` : '';
    consoleMethod(`SW-${level.toUpperCase()}: [${category}] ${message}${dataStr}`);

    // Try to send to main thread if clients are available
    this.sendToMainThread(logEntry);

    return logEntry;
  }

  debug(category, message, data) {
    return this.log('debug', category, message, data);
  }

  info(category, message, data) {
    return this.log('info', category, message, data);
  }

  warn(category, message, data) {
    return this.log('warn', category, message, data);
  }

  error(category, message, data) {
    return this.log('error', category, message, data);
  }

  async sendToMainThread(logEntry) {
    try {
      const clients = await self.clients.matchAll();
      clients.forEach(client => {
        client.postMessage({
          type: 'SW_LOG',
          log: logEntry
        });
      });
    } catch (error) {
      // Silently fail if clients not available
    }
  }

  getLogs() {
    return [...this.logs];
  }

  clearLogs() {
    this.logs = [];
  }
}

// Create global instance
const swLogger = new SWLogger();

// Make it available globally in SW
self.SWLogger = swLogger;
