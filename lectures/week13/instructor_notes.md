# Week 13 — Instructor notes: JavaScript arrays, collections and DOM input events

DE0824 Web Development · Fall 2026 · Digital Humanities Master's

## Place in the syllabus

- Week 11: loops and accumulators.
- Week 12: named functions, DOM selection, click events and shared counter state.
- Week 13: arrays, input events, processing collections and updating the page.
- Week 14: objects, JSON, event targets and integration.

[Student lecture](javascript_arrays.html) · [Lecture script](javascript_arrays.js) · [Minimal live-coding application](arrays_events_live.html) · [Minimal JavaScript](arrays_events_live.js).

The lecture is a reference, not a script to type in its entirety. Build the small application from scratch or copy the final example for independent modification. Keep each checkpoint runnable before proceeding.

## Outcomes

Students can explain zero-based indices, length, mutation with push/pop, iteration with for and for...of, conditional counting, rendering, and native input/change/submit events. They can trace input → event → handler → array change → render → DOM → browser display.

## Core live coding (90 minutes)

| Minutes | Checkpoint | Working result |
| --- | --- | --- |
| 0–10 | Recall Week 12 | Compare renderCount() with renderBooks(); predict a loop result |
| 10–25 | Array in Console | Inspect, push, pop, replace, test empty array and const binding |
| 25–40 | Iterate and process | Print indexed values; for...of; count years before a threshold |
| 40–60 | Render a list | Empty ul → DOM selection → createElement/textContent/append → replaceChildren |
| 60–80 | Click then submit | Add fixed title with click; add labelled input/form; preventDefault, trim, push, render, clear field |
| 80–90 | Debug and vary | Omit renderBooks; compare data and DOM; add collection count |

### 0–25: connect to prior knowledge

Use the lecture array explorer after students predict the result in Console. Demonstrate books[0], books[books.length - 1], books[books.length], empty pop(), and mutation of a const array. Use a separate Console variable name if running on the lecture page (its script already defines books). Explain a variable's binding separately from the contents of the array.

### 25–40: combine previous weeks

Use an index loop and then for...of. Deliberately use <= instead of <. Count publication years before 1900, then 1930; expected results 1 and 2. Optional arithmetic average is 1939 for the four sample years; guard against an empty array. Avoid higher-order methods in the core path.

### 40–60: minimal HTML and rendering

Create a fresh HTML file with an empty ul id="book-list" and a deferred script. Define the array, select the list, write renderBooks() with a loop, createElement, textContent and append. Call it once. Change the array in Console and observe the stale DOM. Call the renderer again; omit clearing and observe duplicate list items, then fix.

### 60–80: familiar click before new form event

First add an Add sample button and named addSample() handler using push and renderBooks. This reuses Week 12. Then introduce the labelled form and text input. Register a named addBook(event) handler on the form, not a click handler on its submit button. Demonstrate Enter, native required validation, whitespace-only validation with trim(), and preventDefault(). Explain that the browser passes the event argument. Show the difference between named and anonymous handlers only after the named version works.

### 80–90: diagnose and modify

Ask students to predict what happens without renderBooks(). Reproduce, inspect Console and Elements, restore, retest. Add a count to renderBooks() using books.length. If students need more time, stop with the working form and list; remaining operations can be independent practice.

## Optional extension (30 minutes)

- 10 min: native event laboratory. Type, leave the field, select an option, submit by Enter. Compare input versus change versus submit. Test the live UTF-16 length example with Rīga and 📚.
- 10 min: implement remove/clear; protect empty pop; explain copying and reset using the lecture demonstration. Explain that reload loses in-memory changes.
- 10 min: student variation: Show first title and duplicate detection via a loop and condition. Discuss search only if ready.

## Required student practice

Copy the two minimal application files into one folder. Modify initial titles; verify count, add with Enter, whitespace rejection, removal and clearing. Add a Show first title button with a named handler and an empty-array branch. Implement containsTitle(title) with for...of and an if statement; reject exact duplicates in addBook. Explain why push alone leaves the DOM stale. The completed minimal example intentionally does not implement these two new exercises.

## Debugging and verification

| Symptom | Cause to demonstrate |
| --- | --- |
| Last value undefined | Off-by-one index |
| Array changed, page stale | Missing renderBooks |
| Repeated items after rendering | Missing replaceChildren |
| Form navigates/reloads | Missing preventDefault |
| Spaces accepted | Missing trim and empty check |
| TypeError reading null | Wrong ID or script executes before DOM exists |

Test both pointer activation and Enter, empty and whitespace-only input, repeated rendering, empty removal, and HTML-like user input such as <b>title</b> (must display as plain text). Inspect Console, Elements and Sources. Use textContent, not innerHTML, for user-provided strings.

## Pedagogical boundaries and next week

Keep required material to strings/numbers in arrays, loops, conditions, named functions, DOM creation and basic events. Optional spread copying is shallow; do not introduce nested data yet. Avoid map/filter/reduce, arrow functions, destructuring, frameworks and storage APIs. The optional search exercise prepares for Week 14's search over structured records; do not teach JSON or objects in advance.

Exit question: trace a submitted title from the input through the event, handler, validation, mutation, renderer and visible DOM. Ask which step changes the array and which changes the display.

## Sources

- [MDN Indexed collections](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections)
- [MDN Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [JavaScript.info Arrays](https://javascript.info/array)
- [MDN input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event)
- [MDN change event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event)
- [MDN submit event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event)
