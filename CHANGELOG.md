# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2025-01-08

### ✨ Added
- **Framework Agnostic Core**: Logger service that works with any framework
- **React Integration**: `UniversalLogger` component and `useUniversalLogger` hook
- **Service Worker Support**: Dedicated `sw-logger.js` for Service Worker logging
- **Multiple Log Levels**: Debug, Info, Warning, Error with color coding
- **Categorization**: Organize logs by categories for better filtering
- **Persistent Storage**: Automatic localStorage persistence
- **Real-time Updates**: Subscription-based updates for live logging
- **Export/Import**: JSON export/import functionality for logs
- **Statistics**: Show counts by level and category
- **Responsive UI**: Mobile-friendly interface with theme support
- **UMD Build**: Universal Module Definition for browser and Node.js

### 🎨 Features
- **Dark/Light Theme**: Automatic theme detection and manual toggle
- **Flexible Positioning**: Position logger UI in any corner
- **Filtering**: Filter by level, category, or text search
- **Collapsible Interface**: Minimize/maximize logger panel
- **Performance Optimized**: Configurable log limits and efficient rendering

### 📦 Distribution
- **NPM Package**: Available as `@koroner616/universal-logger`
- **Multiple Formats**: UMD, ES6 modules, CommonJS support
- **External React**: React as external dependency for smaller bundles
- **CSS Extraction**: Separate CSS file for styling

### 🔧 Technical
- **Singleton Pattern**: Single logger instance across the application
- **Memory Management**: Configurable max logs with automatic cleanup
- **Error Boundaries**: Safe error handling in React components
- **TypeScript Ready**: Compatible with TypeScript projects

### 📚 Documentation
- **Complete README**: Installation and usage examples
- **Integration Guide**: Framework-specific integration instructions
- **API Documentation**: Detailed method and component documentation
- **Examples**: React and Vanilla JS usage examples

### 🧪 Examples
- **React Example**: Complete React app with hook usage
- **Vanilla JS Example**: Browser-ready HTML example
- **Service Worker**: SW integration examples
- **Advanced Usage**: Subscription, filtering, and export examples
