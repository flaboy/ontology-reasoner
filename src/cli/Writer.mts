// Native output sinks used by CLI and hierarchy rendering. LGPL-3.0-or-later.
import {openSync, writeSync, fsyncSync, closeSync} from 'node:fs';

export interface TextWriter { print(value: string): void; println(value?: string): void }
export interface PrintWriter extends TextWriter { flush(): void }
export interface StreamTarget { write(value: string): void; end?(): void }

export class Writer implements PrintWriter {
  print(_value: string): void { throw new Error('Writer.print must be implemented.'); }
  println(value = ''): void { this.print(`${value}\n`); }
  flush(): void {}
  close(): void {}
}
export class StringWriter extends Writer {
  readonly _parts: string[] = [];
  override print(value: string): void { this._parts.push(String(value)); }
  override toString(): string { return this._parts.join(''); }
  reset(): void { this._parts.length = 0; }
}
export class StreamWriter extends Writer {
  readonly stream: StreamTarget;
  constructor(stream: StreamTarget) {
    super();
    if (stream === null || stream === undefined || typeof stream.write !== 'function') throw new Error('StreamWriter requires a stream with a write(string) method.');
    this.stream = stream;
  }
  override print(value: string): void { this.stream.write(String(value)); }
  override flush(): void {}
  override close(): void { if (typeof this.stream.end === 'function') this.stream.end(); }
}
export class FileWriter extends Writer {
  readonly filePath: string;
  fd: number | null;
  constructor(filePath: string) {
    super(); this.filePath = filePath;
    try { this.fd = openSync(filePath, 'w'); }
    catch (error) {
      if (error !== null && typeof error === 'object' && 'code' in error && (error.code === 'EACCES' || error.code === 'EPERM' || error.code === 'EROFS')) throw new Error(`unable to write to ${filePath}`);
      throw new Error(`unable to open ${filePath} for writing`);
    }
  }
  override print(value: string): void {
    if (this.fd === null) throw new TypeError('FileWriter is closed');
    writeSync(this.fd, String(value));
  }
  override flush(): void {
    if (this.fd === null) return;
    try { fsyncSync(this.fd); } catch { /* Some platforms and streams do not support fsync. */ }
  }
  override close(): void {
    if (this.fd !== null) {
      try { closeSync(this.fd); } catch { /* The descriptor may already be closed. */ }
      this.fd = null;
    }
  }
}
export function openWriter(filePath?: string | null, stdout: StreamTarget = process.stdout): Writer {
  return filePath === null || filePath === undefined || filePath === '-' ? new StreamWriter(stdout) : new FileWriter(filePath);
}
