export interface ChapterMetaItem { id: string; slug: string; title: string; }

/** Lightweight 18-chapter index keeping initial entry JS small (lazy-load full CHAPTERS elsewhere). */
export const CHAPTER_META: ChapterMetaItem[] = [
  { id: "CH01", slug: "ch01", title: "Web Foundations & Browser Architecture" },
  { id: "CH02", slug: "ch02", title: "Language Foundations, Values, Types & Coercion" },
  { id: "CH03", slug: "ch03", title: "Functions, Composition & Higher-Order Abstraction" },
  { id: "CH04", slug: "ch04", title: "Scope, Execution Contexts, Closures & this" },
  { id: "CH05", slug: "ch05", title: "Data Structures, Collections, Unicode & Precision" },
  { id: "CH06", slug: "ch06", title: "Object Model, Prototypes, Classes & Metaprogramming" },
  { id: "CH07", slug: "ch07", title: "Iteration, Generators & ES Modules" },
  { id: "CH08", slug: "ch08", title: "Asynchrony, Promises, async/await & the Event Loop" },
  { id: "CH09", slug: "ch09", title: "DOM, Events, Accessibility & Web Components" },
  { id: "CH10", slug: "ch10", title: "Networking, Fetch, CORS & Real-Time Data" },
  { id: "CH11", slug: "ch11", title: "Browser Capabilities, Storage, Workers & Privacy" },
  { id: "CH12", slug: "ch12", title: "Engineering, Debugging, Testing & Tooling" },
  { id: "CH13", slug: "ch13", title: "Performance, Rendering Pipeline & Memory Management" },
  { id: "CH14", slug: "ch14", title: "Defensive Web Security & Browser Boundaries" },
  { id: "CH15", slug: "ch15", title: "Frontend Architecture, State Management & UI Resilience" },
  { id: "CH16", slug: "ch16", title: "Ecosystem Boundaries (Node.js, TypeScript, Frameworks & WASM)" },
  { id: "CH17", slug: "ch17", title: "Advanced Semantics, Realms, Shared Memory & ES2025/ES2026" },
  { id: "CH18", slug: "ch18", title: "Practical Integration, Debugging Mastery & Interview Readiness" },
];
