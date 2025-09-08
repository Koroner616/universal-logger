import React, { useState, useEffect, useRef } from 'react';
import LoggerService from './LoggerService';
import './UniversalLogger.css';

const UniversalLogger = ({
  position = 'bottom-right',
  maxLogs = 100,
  title = 'Universal Logger',
  defaultVisible = false,
  width = 600,
  height = 400
}) => {
  const [isVisible, setIsVisible] = useState(defaultVisible);
  const [logs, setLogs] = useState([]);
  const [filters, setFilters] = useState({
    level: '',
    category: '',
    search: ''
  });
  const [stats, setStats] = useState({ total: 0, byLevel: {}, byCategory: {} });
  const logContainerRef = useRef(null);

  useEffect(() => {
    // Subscribe to logger updates
    const unsubscribe = LoggerService.subscribe((updatedLogs) => {
      setLogs(updatedLogs);
      setStats(LoggerService.getStats());
    });

    // Initial load
    setLogs(LoggerService.getFilteredLogs());
    setStats(LoggerService.getStats());
    LoggerService.setMaxLogs(maxLogs);

    return unsubscribe;
  }, [maxLogs]);

  useEffect(() => {
    // Update filters in service
    LoggerService.setFilters(filters);
  }, [filters]);

  useEffect(() => {
    // Auto-scroll to bottom when new logs arrive
    if (logContainerRef.current && isVisible) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs, isVisible]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleClearLogs = () => {
    LoggerService.clearLogs();
  };

  const handleExportLogs = () => {
    const logsJson = LoggerService.exportLogs();
    const blob = new Blob([logsJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `universal-logger-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatLogData = (data) => {
    if (data === null || data === undefined) return '';
    if (typeof data === 'string') return data;
    return JSON.stringify(data, null, 2);
  };

  const getLogLevelColor = (level) => {
    switch (level) {
      case 'debug': return '#6c757d';
      case 'info': return '#17a2b8';
      case 'warn': return '#ffc107';
      case 'error': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const positionClasses = {
    'top-left': 'ul-position-top-left',
    'top-right': 'ul-position-top-right',
    'bottom-left': 'ul-position-bottom-left',
    'bottom-right': 'ul-position-bottom-right',
    'center': 'ul-position-center'
  };

  if (!isVisible) {
    return (
      <button 
        className={`ul-toggle-btn ${positionClasses[position]}`}
        onClick={() => setIsVisible(true)}
        title="Show Universal Logger"
      >
        📋 {stats.total}
      </button>
    );
  }

  return (
    <div 
      className={`ul-container ${positionClasses[position]}`}
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <div className="ul-header">
        <div className="ul-title">{title}</div>
        <div className="ul-stats">
          <span className="ul-stat ul-stat-total">Total: {stats.total}</span>
          <span className="ul-stat ul-stat-error">❌ {stats.byLevel.error || 0}</span>
          <span className="ul-stat ul-stat-warn">⚠️ {stats.byLevel.warn || 0}</span>
          <span className="ul-stat ul-stat-info">ℹ️ {stats.byLevel.info || 0}</span>
          <span className="ul-stat ul-stat-debug">🐛 {stats.byLevel.debug || 0}</span>
        </div>
        <div className="ul-actions">
          <button onClick={handleClearLogs} title="Clear logs">🗑️</button>
          <button onClick={handleExportLogs} title="Export logs">💾</button>
          <button onClick={() => setIsVisible(false)} title="Hide logger">❌</button>
        </div>
      </div>

      <div className="ul-filters">
        <select 
          value={filters.level} 
          onChange={(e) => handleFilterChange('level', e.target.value)}
          className="ul-filter-select"
        >
          <option value="">All Levels</option>
          <option value="debug">Debug</option>
          <option value="info">Info</option>
          <option value="warn">Warning</option>
          <option value="error">Error</option>
        </select>

        <input
          type="text"
          placeholder="Filter by category..."
          value={filters.category}
          onChange={(e) => handleFilterChange('category', e.target.value)}
          className="ul-filter-input"
        />

        <input
          type="text"
          placeholder="Search logs..."
          value={filters.search}
          onChange={(e) => handleFilterChange('search', e.target.value)}
          className="ul-filter-input"
        />
      </div>

      <div className="ul-logs-container" ref={logContainerRef}>
        {logs.length === 0 ? (
          <div className="ul-no-logs">No logs found</div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className={`ul-log-entry ul-log-${log.level}`}>
              <div className="ul-log-header">
                <span 
                  className="ul-log-level"
                  style={{ backgroundColor: getLogLevelColor(log.level) }}
                >
                  {log.level.toUpperCase()}
                </span>
                <span className="ul-log-category">{log.category}</span>
                <span className="ul-log-timestamp">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <div className="ul-log-message">{log.message}</div>
              {log.data && (
                <div className="ul-log-data">
                  <pre>{formatLogData(log.data)}</pre>
                </div>
              )}
              {log.stack && (
                <details className="ul-log-stack">
                  <summary>Stack Trace</summary>
                  <pre>{log.stack}</pre>
                </details>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UniversalLogger;
