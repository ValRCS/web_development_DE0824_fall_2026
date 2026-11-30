"use strict";

// Week 13 — three independent demonstrations. Loaded with defer.
// 1. Array explorer: separate state from the catalogue.
const startingBooks = ["Hamlet", "Faust", "Mērnieku laiki"];
const explorerBooks = [...startingBooks];
const explorerCells = document.querySelector("#explorer-cells");
const explorerSummary = document.querySelector("#explorer-summary");
const explorerOperation = document.querySelector("#explorer-operation");
const explorerArray = document.querySelector("#explorer-array");
const replaceButton = document.querySelector("#explorer-replace");

function renderExplorer(operation) {
    explorerCells.replaceChildren();
    for (let i = 0; i < explorerBooks.length; i++) {
        const cell = document.createElement("div");
        cell.classList.add("array-cell");
        const indexLabel = document.createElement("small");
        indexLabel.textContent = "Index " + i;
        const value = document.createElement("strong");
        value.textContent = explorerBooks[i];
        cell.append(indexLabel, value);
        explorerCells.append(cell);
    }
    if (explorerBooks.length === 0) {
        explorerCells.textContent = "Empty array []";
    }
    let lastIndex = "none";
    if (explorerBooks.length > 0) {
        lastIndex = explorerBooks.length - 1;
    }
    explorerSummary.textContent =
        "Length: " + explorerBooks.length + " · Last index: " + lastIndex;
    explorerOperation.textContent = operation;
    // Format the display manually; JSON is introduced in Week 14.
    explorerArray.textContent = '["' + explorerBooks.join('", "') + '"]';
    if (explorerBooks.length === 0) {
        explorerArray.textContent = "[]";
    }
    replaceButton.disabled = explorerBooks.length < 2;
}

function pushExplorer() {
    explorerBooks.push("The Trial");
    renderExplorer('push("The Trial")');
}
function popExplorer() {
    const removed = explorerBooks.pop();
    renderExplorer("pop() returned " + removed);
}
function replaceExplorer() {
    if (explorerBooks.length >= 2) {
        explorerBooks[1] = "The Odyssey";
        renderExplorer('books[1] = "The Odyssey"');
    }
}
function clearExplorer() {
    explorerBooks.length = 0;
    renderExplorer("books.length = 0");
}
function resetExplorer() {
    explorerBooks.length = 0;
    for (const book of startingBooks) {
        explorerBooks.push(book);
    }
    renderExplorer("Initial array restored");
}

document.querySelector("#explorer-push").addEventListener("click", pushExplorer);
document.querySelector("#explorer-pop").addEventListener("click", popExplorer);
replaceButton.addEventListener("click", replaceExplorer);
document.querySelector("#explorer-clear").addEventListener("click", clearExplorer);
document.querySelector("#explorer-reset").addEventListener("click", resetExplorer);
renderExplorer("Initial array");

// 2. Input events: live length and an actual browser event log.
const previewInput = document.querySelector("#preview-input");
const previewCount = document.querySelector("#preview-count");

function updatePreview() {
    previewCount.textContent = previewInput.value.length + " code units";
}
previewInput.addEventListener("input", updatePreview);

const eventTitle = document.querySelector("#event-title");
const eventLanguage = document.querySelector("#event-language");
const eventForm = document.querySelector("#event-form");
const eventLog = document.querySelector("#event-log");
const eventStatus = document.querySelector("#event-status");

function logEvent(message) {
    const item = document.createElement("li");
    item.textContent = message;
    eventLog.prepend(item);
    // Keep the demonstration bounded.
    if (eventLog.children.length > 10) {
        eventLog.lastElementChild.remove();
    }
    eventStatus.textContent = message;
}

function reportTitleInput() {
    logEvent("input — title: " + eventTitle.value);
}
function reportTitleChange() {
    logEvent("change — title: " + eventTitle.value);
}
function reportLanguageInput() {
    logEvent("input — language: " + eventLanguage.value);
}
function reportLanguageChange() {
    logEvent("change — language: " + eventLanguage.value);
}
function reportSubmit(event) {
    event.preventDefault();
    logEvent("submit — " + eventTitle.value + " / " + eventLanguage.value);
}
function clearEventLog() {
    eventLog.replaceChildren();
    eventStatus.textContent = "No events yet.";
}

eventTitle.addEventListener("input", reportTitleInput);
eventTitle.addEventListener("change", reportTitleChange);
eventLanguage.addEventListener("input", reportLanguageInput);
eventLanguage.addEventListener("change", reportLanguageChange);
eventForm.addEventListener("submit", reportSubmit);
document.querySelector("#event-clear").addEventListener("click", clearEventLog);

// 3. Digital library catalogue: array → render → DOM.
const books = [...startingBooks];
const list = document.querySelector("#book-list");
const count = document.querySelector("#book-count");
const emptyMessage = document.querySelector("#book-empty");
const catalogueStatus = document.querySelector("#catalogue-status");
const form = document.querySelector("#book-form");
const titleInput = document.querySelector("#book-title");

function renderBooks() {
    list.replaceChildren();
    for (const book of books) {
        const item = document.createElement("li");
        item.textContent = book;
        list.append(item);
    }
    count.textContent = books.length;
    emptyMessage.hidden = books.length !== 0;
}

function addBook(event) {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (title === "") {
        catalogueStatus.textContent = "Please enter a nonempty title.";
        return;
    }
    books.push(title);
    renderBooks();
    catalogueStatus.textContent = "Added: " + title;
    titleInput.value = "";
    titleInput.focus();
}

function removeLastBook() {
    if (books.length === 0) {
        catalogueStatus.textContent = "The collection is already empty.";
        return;
    }
    const removed = books.pop();
    renderBooks();
    catalogueStatus.textContent = "Removed: " + removed;
}

function clearBooks() {
    books.length = 0;
    renderBooks();
    catalogueStatus.textContent = "Collection cleared.";
}

function resetBooks() {
    books.length = 0;
    for (const book of startingBooks) {
        books.push(book);
    }
    renderBooks();
    catalogueStatus.textContent = "Sample collection restored.";
}

form.addEventListener("submit", addBook);
document.querySelector("#remove-last").addEventListener("click", removeLastBook);
document.querySelector("#clear-books").addEventListener("click", clearBooks);
document.querySelector("#reset-books").addEventListener("click", resetBooks);
renderBooks();
