import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoggerService {
  private readonly prefix = '[NewsFeed]';

  info(message: string, ...data: unknown[]): void {
    console.log(`%c${this.prefix} INFO: ${message}`, 'color: #2196F3', ...data);
  }

  warn(message: string, ...data: unknown[]): void {
    console.warn(`%c${this.prefix} WARN: ${message}`, 'color: #FF9800', ...data);
  }

  error(message: string, ...data: unknown[]): void {
    console.error(`%c${this.prefix} ERROR: ${message}`, 'color: #F44336', ...data);
  }

  // Optional: method to demonstrate singleton behavior
  getInstanceId(): string {
    return (this as any)._instanceId || ((this as any)._instanceId = Math.random().toString(36).slice(2));
  }
}
