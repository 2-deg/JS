declare module 'node:vm' {
  export function createContext(sandbox?: Record<string, unknown>): Record<string, unknown>;
  export class Script {
    constructor(code: string);
    runInContext(ctx: Record<string, unknown>, opts?: { timeout?: number }): unknown;
  }
  const vm: { createContext: typeof createContext; Script: typeof Script };
  export default vm;
}

declare module 'node:fs' {
  export function readFileSync(path: string, enc: 'utf8'): string;
  export function existsSync(path: string): boolean;
  export function readdirSync(path: string): string[];
  const fs: {
    readFileSync: typeof readFileSync;
    existsSync: typeof existsSync;
    readdirSync: typeof readdirSync;
  };
  export default fs;
}

declare module 'node:path' {
  export function resolve(...paths: string[]): string;
  export function join(...paths: string[]): string;
  const path: { resolve: typeof resolve; join: typeof join };
  export default path;
}

declare const process: { cwd(): string };
