// CRITICAL: Import bootstrap FIRST to set network ID before any other Midnight SDK modules
import './bootstrap';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { DeployedAuctionProvider } from './contexts/DeployedAuctionContext';
import { Buffer } from 'buffer';
window.Buffer = Buffer;

// Mock logger that matches pino Logger interface
const logger = {
  trace: (message: string, ...args: any[]) => console.log(message, ...args),
  info: (message: string, ...args: any[]) => console.log(message, ...args),
  error: (message: string, ...args: any[]) => console.error(message, ...args),
  warn: (message: string, ...args: any[]) => console.warn(message, ...args),
  debug: (message: string, ...args: any[]) => console.log(message, ...args),
  fatal: (message: string, ...args: any[]) => console.error(message, ...args),
  level: 'info' as const
};

logger.trace('Using TestNet with public infrastructure');

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <DeployedAuctionProvider logger={logger as any}>
      <App />
    </DeployedAuctionProvider>
  </StrictMode>,
);
