// ============================================
// SportzFlex - Logger Service
// ============================================

import { isDev } from '../config';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

class Logger {
  private prefix = '[SportzFlex]';

  private log(level: LogLevel, tag: string, message: string, ...args: unknown[]): void {
    if (!isDev && level === 'debug') return;

    const timestamp = new Date().toISOString();
    const formattedMessage = `${this.prefix} [${timestamp}] [${level.toUpperCase()}] [${tag}] ${message}`;

    switch (level) {
      case 'debug':
        console.debug(formattedMessage, ...args);
        break;
      case 'info':
        console.info(formattedMessage, ...args);
        break;
      case 'warn':
        console.warn(formattedMessage, ...args);
        break;
      case 'error':
        console.error(formattedMessage, ...args);
        break;
    }
  }

  debug(tag: string, message: string, ...args: unknown[]): void {
    this.log('debug', tag, message, ...args);
  }

  info(tag: string, message: string, ...args: unknown[]): void {
    this.log('info', tag, message, ...args);
  }

  warn(tag: string, message: string, ...args: unknown[]): void {
    this.log('warn', tag, message, ...args);
  }

  error(tag: string, message: string, ...args: unknown[]): void {
    this.log('error', tag, message, ...args);
  }
}

export const logger = new Logger();
