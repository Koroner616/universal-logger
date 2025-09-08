import React from 'react';
import { useUniversalLogger, UniversalLogger } from '@koroner616/universal-logger';

function ExampleApp() {
  const logger = useUniversalLogger('ExampleApp');

  const handleButtonClick = () => {
    logger.info('User clicked the button');
  };

  const handleError = () => {
    try {
      // Simular un error
      throw new Error('This is a test error');
    } catch (error) {
      logger.error('An error occurred', error);
    }
  };

  const handleServiceWorkerLog = () => {
    // Enviar mensaje al Service Worker para que loggee algo
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({
        type: 'TEST_LOG',
        message: 'Test log from main thread'
      });
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Universal Logger - React Example</h1>
      
      <div style={{ marginBottom: '10px' }}>
        <button onClick={handleButtonClick}>
          Log Info Message
        </button>
      </div>
      
      <div style={{ marginBottom: '10px' }}>
        <button onClick={handleError}>
          Log Error Message
        </button>
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={handleServiceWorkerLog}>
          Test Service Worker Log
        </button>
      </div>

      {/* Interfaz del Universal Logger */}
      <UniversalLogger 
        position="bottom-right" 
        theme="dark" 
        maxHeight="400px"
      />
    </div>
  );
}

export default ExampleApp;
