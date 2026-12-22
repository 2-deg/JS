import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH09_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-09-01': makeExperience(
    'The Delete Button That Appeared Too Late',
    'Five hundred rows each have a listener, and row 501 has none. One listener on the stable list can handle current and future buttons.',
    'timeline',
    [
      ['Stop 1 · the journey', 'Events travel through ancestors', 'A click can capture from an ancestor toward the target and bubble back outward. Delegation listens on a stable parent and inspects the event target or closest matching element.', 'preventDefault cancels a default action; stopPropagation stops propagation to other nodes. They solve different problems.', 'Stopping propagation can break analytics, global Escape handling, or other delegated behavior.', 'pip', 'DIAG-DOM-DELEGATION'],
      ['Stop 2 · the stable parent', 'One listener, many current and future items', 'A listener on ul or another persistent container sees clicks from buttons added later. Match data-delete or another explicit attribute and ignore clicks that do not belong to the control.', 'Delegation reduces listener count and works with dynamic content, but it still needs correct target filtering.', 'A nested clickable element can be mistaken for the intended button without closest or composedPath handling.', 'arbor', 'DIAG-DOM-DELEGATION'],
      ['Stop 3 · the form', 'FormData reads successful controls', 'FormData can collect named form controls and their values, including files when appropriate. It does not automatically validate authorization or sanitize every downstream use.', 'Delegation and form serialization are convenience mechanisms, not security boundaries.', 'focus and blur do not bubble in the same way; focusin and focusout are the delegatable focus events.', 'vault', 'DIAG-DOM-DELEGATION'],
    ],
    ['Default action versus propagation', 'preventDefault stops behavior such as navigation or submission.', 'stopPropagation stops the event from travelling to additional nodes.', 'Use the smallest intervention that achieves the intended behavior.'],
    ['Add a row after delegation is installed', 'Click its delete button and inspect the target.', 'Compare preventDefault with stopPropagation.', 'Delegate focusin and serialize a form with FormData.'],
    ['DIAG-DOM-DELEGATION'],
    'LAB-DOM-DELEGATION',
  ),

  'LES-09-02': makeExperience(
    'The Widget That Painted Every Customer Button Red',
    'A reusable share widget leaks global CSS into host pages. Custom elements and Shadow DOM provide encapsulation, but not a security sandbox.',
    'comparison',
    [
      ['Boundary 1 · custom elements', 'A lifecycle with a name', 'A custom element class extends HTMLElement and is registered with a tag name. connectedCallback, attributeChangedCallback, and disconnectedCallback let it respond to insertion, observed attribute changes, and removal.', 'Lifecycle callbacks are opportunities to initialize and clean up, not a replacement for correct DOM ownership.', 'Reconnecting a node can run connectedCallback again; avoid duplicate listeners or observers.', 'arbor', 'DIAG-CUST-ELEM'],
      ['Boundary 2 · Shadow DOM', 'A separate tree for markup and styles', 'attachShadow creates a shadow root with its own DOM and style scope. Slots can project intentional content into the component while internal styles remain encapsulated from ordinary outer selectors.', 'Open and closed shadow roots are not security boundaries; same-origin script and platform capabilities still matter.', 'Use ::part or explicit custom properties when callers need a supported theming API.', 'vault', 'DIAG-SHADOW-DOM'],
      ['Boundary 3 · composition', 'Encapsulation needs an interface', 'A component can expose attributes, events, parts, and slots deliberately. Too much internal coupling makes the encapsulation illusion break.', 'Shadow DOM isolates style and tree structure; it does not isolate network, storage, or privileged APIs.', 'Do not claim that closed mode makes a component inaccessible to an attacker running first.', 'pip', 'DIAG-SHADOW-DOM'],
    ],
    ['Style encapsulation versus security isolation', 'Shadow DOM scopes a component’s DOM and ordinary CSS.', 'It does not sandbox scripts, network access, storage, or privileged browser APIs.', 'Define a public component interface and apply security controls separately.'],
    ['Define and connect a custom element', 'Change an observed attribute and remove it.', 'Inspect open and closed shadow roots from same-origin script.', 'Theme an internal part through a deliberate public API.'],
    ['DIAG-CUST-ELEM', 'DIAG-SHADOW-DOM'],
  ),

  'LES-09-03': makeExperience(
    'The List Built by Re Parsing HTML',
    'Appending with innerHTML += reparses existing markup on every iteration and treats a username as HTML. Build text nodes and insert them once.',
    'investigation',
    [
      ['Evidence 1 · the injection', 'A string is not automatically markup', 'innerHTML interprets its input as HTML. A username containing an img element with an event attribute can become executable markup instead of harmless text.', 'createElement plus textContent creates a text node; it does not interpret the username as HTML.', 'Sanitization is a separate problem when rich HTML is genuinely required; avoid innerHTML for ordinary user text.', 'vault', 'DIAG-DOM-SAFE'],
      ['Evidence 2 · the repeated work', 'innerHTML += rebuilds the existing content', 'Each += reads and reparses the current HTML string and replaces the list content. A fragment can collect many new nodes before one insertion into the document.', 'Appending a DocumentFragment moves its children into the parent and leaves the fragment empty.', 'A fragment avoids repeated document insertion; it does not make a huge synchronous DOM update free.', 'arbor', 'DIAG-DOM-SAFE'],
      ['Evidence 3 · the representation', 'Nodes and attributes are different interfaces', 'Properties such as input.value and attributes such as value can diverge after user interaction. Set the property or attribute according to the behavior you intend, and use safe DOM APIs for dynamic content.', 'A safe insertion strategy reduces both injection and unnecessary parsing.', 'TextContent is for text; it is not a general HTML sanitizer.', 'pip', 'DIAG-DOM-SAFE'],
    ],
    ['HTML parsing versus text nodes', 'innerHTML interprets markup and can create active content.', 'createElement and textContent construct nodes without interpreting user text as HTML.', 'Build dynamic lists with safe nodes and batch the insertion.'],
    ['Insert a username containing HTML', 'Compare innerHTML with textContent.', 'Build five hundred nodes in a fragment and inspect the insertion.', 'Compare an input property with its value attribute.'],
    ['DIAG-DOM-SAFE'],
  ),

  'LES-09-04': makeExperience(
    'The Modal Without a Keyboard Exit',
    'A hand-built overlay has no reliable Escape path and lets focus wander behind it. The native dialog element supplies important behavior, but accessible content still needs deliberate design.',
    'timeline',
    [
      ['Stop 1 · top layer', 'showModal changes the interaction context', 'HTMLDialogElement.showModal() places the dialog in the browser top layer and makes the rest of the document inert for modal interaction. The ::backdrop pseudo-element can style the backdrop.', 'A large z-index is not a substitute for top-layer modal behavior.', 'The cancel event on Escape is cancellable; preventing it keeps the dialog open.', 'arbor', 'DIAG-DIALOG-FOCUS'],
      ['Stop 2 · focus', 'Native behavior helps, content still matters', 'Modal dialogs move focus into the dialog and can restore focus when closed. Authors still need sensible initial focus, labelled controls, and a logical tab order for custom content.', 'Roving tabindex can make a composite widget such as a toolbar use one tab stop and arrow-key navigation.', 'Do not remove focusability from every element and assume the browser will invent a good order.', 'pip', 'DIAG-DIALOG-FOCUS'],
      ['Stop 3 · cleanup', 'Close is a state transition', 'Call close or otherwise dismiss the dialog according to the application flow, and clean up any listeners or observers owned by the component. Returning focus is part of a complete keyboard experience.', 'Native dialog behavior complements, rather than replaces, accessible naming and keyboard testing.', 'A custom overlay that merely looks like a dialog does not gain these semantics automatically.', 'vault', 'DIAG-DIALOG-FOCUS'],
    ],
    ['Native modal behavior versus custom overlay', 'showModal provides top-layer, inert-background, and Escape-related behavior.', 'Accessible naming, initial focus, tab order, and restoration still require deliberate implementation.', 'Start with native semantics and test the complete keyboard path.'],
    ['Open a modal dialog with the keyboard', 'Press Escape and inspect cancel behavior.', 'Tab through custom controls and test roving tabindex.', 'Close the dialog and verify focus restoration.'],
    ['DIAG-DIALOG-FOCUS'],
  ),

  'LES-09-05': makeExperience(
    'The Scroll Handler Reading Fifty Rectangles',
    'A scroll handler measures fifty images on every pixel of movement. Observers let the browser notify the app about visibility and size changes instead of forcing measurements in the hot loop.',
    'gallery',
    [
      ['Exhibit A · visibility', 'IntersectionObserver watches relationships', 'IntersectionObserver asynchronously reports when observed elements enter or leave a viewport or another root. It can drive lazy loading and sentinel-based pagination without a scroll handler measuring every element.', 'Initial observation can produce an initial callback; design for that rather than assuming only user scrolling triggers work.', 'An observer does not make every intersection exactly pixel-perfect or synchronous.', 'arbor', 'DIAG-OBSERVERS-3'],
      ['Exhibit B · size', 'ResizeObserver watches boxes', 'ResizeObserver reports element content or border-box size changes and is useful for responsive charts and components. It can still trigger layout work, so callbacks should avoid unnecessary synchronous reads and writes.', 'MutationObserver watches DOM changes; it is a different tool from viewport visibility or element resize.', 'Observing many elements can still cost work; measure before assuming observers are free.', 'courier', 'DIAG-OBSERVERS-3'],
      ['Exhibit C · cleanup', 'Disconnect when ownership ends', 'If a component keeps an observer alive, disconnect it when the component is removed so it does not retain observed targets or continue callbacks. Shadow DOM elements can be observed when the code has the appropriate references, but tree boundaries still matter.', 'Cleanup is part of observer ownership, not an optional optimization.', 'A disconnected observer should not be expected to report changes for removed targets.', 'vault', 'DIAG-OBSERVERS-3'],
    ],
    ['Scroll measurement versus observer notification', 'A scroll handler can force repeated geometry reads.', 'Intersection and Resize observers request asynchronous notifications for specific conditions.', 'Move condition-based work out of the hot scroll loop and clean up observers.'],
    ['Observe an element entering the viewport', 'Observe a container resize and inspect the callback.', 'Compare MutationObserver with the other two observers.', 'Remove a component and disconnect its observer.'],
    ['DIAG-OBSERVERS-3'],
  ),
};
