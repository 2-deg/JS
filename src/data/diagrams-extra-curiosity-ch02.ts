import type { ConceptDiagramSpec } from '../types/schema';

export const CURIOSITY_CH02_DIAGRAMS: ConceptDiagramSpec[] = [
  {
    id: 'DIAG-CURIOSITY-CH02-BINDING-TDZ',
    chapterId: 'CH02',
    title: 'A Binding Arrow and a Time Boundary',
    layout: 'layers',
    objective: 'Separate const/let binding identity from object mutation and the Temporal Dead Zone.',
    nodes: [
      { id: 'scope', label: 'Enter lexical scope', sub: 'Bindings exist; initialization is separate', tone: 'core' },
      { id: 'tdz', label: 'Temporal Dead Zone', sub: 'let / const read or write can throw', tone: 'warn' },
      { id: 'init', label: 'Initializer runs', sub: 'const cart → array #A1', tone: 'browser' },
      { id: 'mutate', label: 'cart.push("pen")', sub: 'Same array #A1; binding arrow unchanged', tone: 'teal' },
      { id: 'reassign', label: 'cart = [...]', sub: 'const rejects moving the binding arrow', tone: 'ink' },
    ],
    textFallback: 'let and const enter a scope with uninitialized bindings in the TDZ. After initialization, const keeps its binding arrow fixed, but the referenced array can still be mutated.',
    mermaidSource: `flowchart LR
      Scope[Enter lexical scope] --> TDZ[Temporal Dead Zone]
      TDZ --> Init[Initializer runs]
      Init --> Mutate[cart.push mutates same array]
      Init --> Reassign[cart = ... rejected for const]`,
  },
  {
    id: 'DIAG-CURIOSITY-CH02-TYPE-CABINET',
    chapterId: 'CH02',
    title: 'The Primitive Type Cabinet',
    layout: 'layers',
    objective: 'Inspect the seven primitive categories and the special checks needed beyond typeof.',
    nodes: [
      { id: 'string', label: 'string', sub: 'UTF-16 text', tone: 'core' },
      { id: 'number', label: 'number', sub: 'IEEE-754; NaN and precision matter', tone: 'browser' },
      { id: 'bigint', label: 'bigint', sub: 'Arbitrary-precision integers', tone: 'teal' },
      { id: 'boolean', label: 'boolean', sub: 'true or false', tone: 'ink' },
      { id: 'undefined', label: 'undefined', sub: 'Missing or uninitialized value', tone: 'warn' },
      { id: 'null', label: 'null', sub: 'Primitive; typeof null is legacy object', tone: 'warn' },
      { id: 'symbol', label: 'symbol', sub: 'Unique identity tokens', tone: 'core' },
      { id: 'object', label: 'Object category', sub: 'Arrays, functions, Dates, Maps, Sets, Errors', tone: 'browser' },
    ],
    textFallback: 'ECMAScript has seven primitive types plus the Object category. typeof has legacy special cases, so null, arrays, NaN, and large numbers need precise checks.',
    mermaidSource: `flowchart TD
      Cabinet[Seven primitive types] --> String[string]
      Cabinet --> Number[number]
      Cabinet --> BigInt[bigint]
      Cabinet --> Boolean[boolean]
      Cabinet --> Undefined[undefined]
      Cabinet --> Null[null: typeof quirk]
      Cabinet --> Symbol[symbol]
      Cabinet --> Object[Object category]`,
  },
  {
    id: 'DIAG-CURIOSITY-CH02-FALLTHROUGH',
    chapterId: 'CH02',
    title: 'Switch Fall-Through as a Hallway',
    layout: 'flow',
    objective: 'See why a matching case continues into later statements unless execution exits.',
    nodes: [
      { id: 'switch', label: 'switch (role)', sub: 'Evaluate once; compare cases strictly', tone: 'core' },
      { id: 'admin', label: "case 'admin'", sub: 'Match → enter here', tone: 'browser' },
      { id: 'editor', label: "case 'editor'", sub: 'No break → continue', tone: 'warn' },
      { id: 'viewer', label: "case 'viewer'", sub: 'Also runs unless exited', tone: 'warn' },
      { id: 'exit', label: 'break / return / throw', sub: 'Leave the switch deliberately', tone: 'teal' },
    ],
    edges: [
      { from: 'switch', to: 'admin', label: 'admin matches' },
      { from: 'admin', to: 'editor', label: 'fall through' },
      { from: 'editor', to: 'viewer', label: 'fall through' },
      { from: 'viewer', to: 'exit', label: 'exit' },
    ],
    textFallback: 'A matching switch case starts execution at that point. Without break, return, or throw, execution continues through later statements and case labels.',
    mermaidSource: `flowchart LR
      Switch[switch role] --> Admin[case admin]
      Admin --> Editor[case editor: fall through]
      Editor --> Viewer[case viewer: fall through]
      Viewer --> Exit[break / return / throw]`,
  },
  {
    id: 'DIAG-CURIOSITY-CH02-KEYS-VALUES',
    chapterId: 'CH02',
    title: 'Keys Are Not Values',
    layout: 'flow',
    objective: 'Contrast for...in property keys with for...of iterable values.',
    nodes: [
      { id: 'prices', label: 'prices = [10, 20, 30]', sub: 'An array is both indexable and iterable', tone: 'core' },
      { id: 'in', label: 'for...in', sub: 'Enumerable string keys: "0", "1", "2"', tone: 'warn' },
      { id: 'of', label: 'for...of', sub: 'Iterable values: 10, 20, 30', tone: 'teal' },
      { id: 'sum', label: 'sum += price', sub: 'Numeric total: 60', tone: 'browser' },
    ],
    edges: [
      { from: 'prices', to: 'in', label: 'property walk' },
      { from: 'prices', to: 'of', label: 'Symbol.iterator' },
      { from: 'of', to: 'sum', label: 'add values' },
    ],
    textFallback: 'for...in yields enumerable string property keys, including inherited enumerable keys. for...of uses the iterable protocol to yield values such as array elements.',
    mermaidSource: `flowchart LR
      Prices[prices array] --> In[for...in: keys 0,1,2]
      Prices --> Of[for...of: values 10,20,30]
      Of --> Sum[sum = 60]`,
  },
  {
    id: 'DIAG-CURIOSITY-CH02-COERCION-MAZE',
    chapterId: 'CH02',
    title: 'The Coercion Maze at an Input Boundary',
    layout: 'layers',
    objective: 'Compare implicit operator conversion with explicit conversion and validation.',
    nodes: [
      { id: 'raw', label: 'raw = "2"', sub: 'A form, query, or storage value is a string', tone: 'core' },
      { id: 'plus', label: 'raw + 1', sub: 'String concatenation → "21"', tone: 'warn' },
      { id: 'number', label: 'Number(raw)', sub: 'Explicit numeric conversion → 2', tone: 'teal' },
      { id: 'validate', label: 'Number.isFinite(value)', sub: 'Validate before arithmetic', tone: 'browser' },
      { id: 'truth', label: 'Boolean(raw)', sub: 'Any non-empty string is truthy', tone: 'ink' },
      { id: 'primitive', label: 'ToPrimitive for objects', sub: 'Symbol.toPrimitive → valueOf / toString', tone: 'core' },
    ],
    textFallback: 'A string plus a number can concatenate, while Number makes numeric conversion explicit. Validate the result, and remember that truthiness and object-to-primitive conversion follow separate rules.',
    mermaidSource: `flowchart LR
      Raw[raw = "2"] --> Plus[raw + 1: "21"]
      Raw --> Number[Number(raw): 2]
      Number --> Validate[Number.isFinite]
      Raw --> Truth[Boolean(raw): true]
      Object[Object value] --> Primitive[ToPrimitive]`,
  },
  {
    id: 'DIAG-CURIOSITY-CH02-ERROR-CAUSE',
    chapterId: 'CH02',
    title: 'An Error With Its Root Cause Attached',
    layout: 'sequence',
    objective: 'Trace a parse failure into a contextual error while preserving the original cause.',
    nodes: [
      { id: 'parse', label: 'JSON.parse', tone: 'core' },
      { id: 'syntax', label: 'SyntaxError', sub: 'Original technical failure', tone: 'warn' },
      { id: 'wrap', label: 'new Error(message, { cause })', tone: 'browser' },
      { id: 'finally', label: 'finally cleanup', sub: 'Reset loading / release resources', tone: 'teal' },
    ],
    edges: [
      { from: 'parse', to: 'syntax', label: 'throws synchronously' },
      { from: 'syntax', to: 'wrap', label: 'catch and wrap with cause' },
      { from: 'wrap', to: 'finally', label: 'unwind through cleanup' },
    ],
    textFallback: 'A synchronous JSON parse failure can be caught and wrapped with the original error as cause. Finally then performs cleanup before the function exits.',
    mermaidSource: `sequenceDiagram
      participant P as JSON.parse
      participant S as SyntaxError
      participant W as new Error with cause
      participant F as finally cleanup
      P->>S: throws synchronously
      S->>W: catch and wrap with cause
      W->>F: unwind through cleanup`,
  },
];
