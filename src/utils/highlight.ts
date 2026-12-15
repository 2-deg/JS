import type { CodeLanguage } from '../types/schema';

export type TokenKind =
  | 'plain'
  | 'keyword'
  | 'string'
  | 'number'
  | 'comment'
  | 'operator'
  | 'punctuation'
  | 'ident'
  | 'builtin'
  | 'tag'
  | 'attr'
  | 'property'
  | 'boolean';

export interface CodeToken {
  kind: TokenKind;
  text: string;
}

const JS_KEYWORDS = new Set([
  'async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue',
  'debugger', 'default', 'delete', 'do', 'else', 'export', 'extends', 'finally',
  'for', 'from', 'function', 'get', 'if', 'import', 'in', 'instanceof', 'let',
  'new', 'of', 'return', 'set', 'static', 'super', 'switch', 'this', 'throw',
  'try', 'typeof', 'using', 'var', 'void', 'while', 'with', 'yield', 'type',
  'interface', 'as', 'readonly',
]);

const JS_LITERALS = new Set(['true', 'false', 'null', 'undefined', 'NaN', 'Infinity']);

const JS_BUILTINS = new Set([
  'Array', 'BigInt', 'Boolean', 'Date', 'Error', 'Float16Array', 'Function',
  'Intl', 'Iterator', 'JSON', 'Map', 'Math', 'Number', 'Object', 'Promise',
  'Proxy', 'RangeError', 'Reflect', 'RegExp', 'ReferenceError', 'Set',
  'SharedArrayBuffer', 'Atomics', 'Symbol', 'SyntaxError', 'Temporal',
  'TypeError', 'Uint8Array', 'URL', 'URLSearchParams', 'WeakMap', 'WeakRef',
  'WeakSet', 'AbortController', 'AbortSignal', 'EventSource', 'WebSocket',
  'IntersectionObserver', 'MutationObserver', 'ResizeObserver', 'Worker',
  'console', 'document', 'window', 'globalThis', 'fetch', 'setTimeout',
  'clearTimeout', 'queueMicrotask', 'requestAnimationFrame', 'structuredClone',
  'history', 'location', 'localStorage', 'sessionStorage', 'indexedDB',
]);

const JS_TOKEN_RE =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:\\[\s\S]|[^\\`])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[A-Za-z_$][\w$]*|\b0[xX][\da-fA-F_]+\b|\b0[bB][01_]+\b|\b\d+(?:_\d+)*(?:\.\d+)?(?:[eE][+-]?\d+)?n?\b|\b[A-Za-z_$][\w$]*\b|===|!==|=>|\?\?|\?\.|&&|\|\||\.\.\.|<=|>=|==|!=|\*\*|[+\-*/%<>=!&|^~?:]|[(){}[\].,;])/g;

function tokenizeJs(code: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let lastIndex = 0;

  for (const match of code.matchAll(JS_TOKEN_RE)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      tokens.push({ kind: 'plain', text: code.slice(lastIndex, idx) });
    }
    const text = match[0];
    let kind: TokenKind = 'plain';

    if (text.startsWith('//') || text.startsWith('/*')) {
      kind = 'comment';
    } else if (text.startsWith('"') || text.startsWith("'") || text.startsWith('`')) {
      kind = 'string';
    } else if (text.startsWith('#')) {
      kind = 'property';
    } else if (/^\d/.test(text)) {
      kind = 'number';
    } else if (JS_KEYWORDS.has(text)) {
      kind = 'keyword';
    } else if (JS_LITERALS.has(text)) {
      kind = 'boolean';
    } else if (JS_BUILTINS.has(text)) {
      kind = 'builtin';
    } else if (/^[A-Za-z_$]/.test(text)) {
      kind = 'ident';
    } else if (/^[(){}[\].,;]$/.test(text)) {
      kind = 'punctuation';
    } else {
      kind = 'operator';
    }

    tokens.push({ kind, text });
    lastIndex = idx + text.length;
  }

  if (lastIndex < code.length) {
    tokens.push({ kind: 'plain', text: code.slice(lastIndex) });
  }
  return tokens;
}

const HTML_TOKEN_RE =
  /(<!--[\s\S]*?-->|<\/?[A-Za-z][\w-]*|\s+[A-Za-z_:][\w.:-]*(?==|\s|>|\/)|="(?:\\.|[^"])*"|='(?:\\.|[^'])*'|\/>|>)/g;

function tokenizeHtml(code: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let lastIndex = 0;

  for (const match of code.matchAll(HTML_TOKEN_RE)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      tokens.push({ kind: 'plain', text: code.slice(lastIndex, idx) });
    }
    const text = match[0];
    let kind: TokenKind = 'plain';
    if (text.startsWith('<!--')) {
      kind = 'comment';
    } else if (text.startsWith('<') || text === '>' || text === '/>') {
      kind = 'tag';
    } else if (text.startsWith('=')) {
      tokens.push({ kind: 'operator', text: '=' });
      tokens.push({ kind: 'string', text: text.slice(1) });
      lastIndex = idx + text.length;
      continue;
    } else {
      kind = 'attr';
    }
    tokens.push({ kind, text });
    lastIndex = idx + text.length;
  }

  if (lastIndex < code.length) {
    tokens.push({ kind: 'plain', text: code.slice(lastIndex) });
  }
  return tokens;
}

const JSON_TOKEN_RE =
  /("(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|[{}\[\],:])/g;

function tokenizeJson(code: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let lastIndex = 0;

  for (const match of code.matchAll(JSON_TOKEN_RE)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      tokens.push({ kind: 'plain', text: code.slice(lastIndex, idx) });
    }
    const text = match[0];
    let kind: TokenKind = 'plain';
    if (text.startsWith('"')) {
      const rest = code.slice(idx + text.length);
      kind = /^\s*:/.test(rest) ? 'property' : 'string';
    } else if (text === 'true' || text === 'false' || text === 'null') {
      kind = 'boolean';
    } else if (/^-?\d/.test(text)) {
      kind = 'number';
    } else {
      kind = 'punctuation';
    }
    tokens.push({ kind, text });
    lastIndex = idx + text.length;
  }

  if (lastIndex < code.length) {
    tokens.push({ kind: 'plain', text: code.slice(lastIndex) });
  }
  return tokens;
}

const CSS_TOKEN_RE =
  /(\/\*[\s\S]*?\*\/|@[A-Za-z-]+|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|--[\w-]+|[A-Za-z-]+(?=\s*:)|#[0-9a-fA-F]{3,8}\b|-?\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|ms|s|deg|ch)?\b|[{};:,])/g;

function tokenizeCss(code: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let lastIndex = 0;
  for (const match of code.matchAll(CSS_TOKEN_RE)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) tokens.push({ kind: 'plain', text: code.slice(lastIndex, idx) });
    const text = match[0];
    let kind: TokenKind = 'plain';
    if (text.startsWith('/*')) kind = 'comment';
    else if (text.startsWith('@')) kind = 'keyword';
    else if (text.startsWith('"') || text.startsWith("'")) kind = 'string';
    else if (text.startsWith('--')) kind = 'builtin';
    else if (text.startsWith('#') || /^-?\d/.test(text)) kind = 'number';
    else if (/^[{};:,]$/.test(text)) kind = 'punctuation';
    else kind = 'property';
    tokens.push({ kind, text });
    lastIndex = idx + text.length;
  }
  if (lastIndex < code.length) tokens.push({ kind: 'plain', text: code.slice(lastIndex) });
  return tokens;
}

export function tokenizeCode(code: string, language: CodeLanguage): CodeToken[] {
  switch (language) {
    case 'js':
    case 'ts':
      return tokenizeJs(code);
    case 'html':
      return tokenizeHtml(code);
    case 'json':
      return tokenizeJson(code);
    case 'css':
      return tokenizeCss(code);
    case 'http':
    case 'text':
    default:
      return [{ kind: 'plain', text: code }];
  }
}

export function renderHighlightedCode(code: string, language: CodeLanguage): HTMLElement {
  const codeEl = document.createElement('code');
  codeEl.className = `language-${language}`;
  const tokens = tokenizeCode(code, language);
  for (const tok of tokens) {
    if (tok.kind === 'plain') {
      codeEl.appendChild(document.createTextNode(tok.text));
    } else {
      const span = document.createElement('span');
      span.className = `tok-${tok.kind}`;
      span.textContent = tok.text;
      codeEl.appendChild(span);
    }
  }
  return codeEl;
}

/**
 * Splits a single whole-snippet token stream at newline boundaries so multi-line
 * comments and template strings retain accurate syntax coloring per line.
 */
export function tokenizeCodeByLines(code: string, language: CodeLanguage): CodeToken[][] {
  const tokens = tokenizeCode(code, language);
  const lines: CodeToken[][] = [[]];
  for (const tok of tokens) {
    const parts = tok.text.split('\n');
    for (let i = 0; i < parts.length; i++) {
      if (i > 0) lines.push([]);
      if (parts[i]!.length > 0) {
        lines[lines.length - 1]!.push({ kind: tok.kind, text: parts[i]! });
      }
    }
  }
  return lines;
}
