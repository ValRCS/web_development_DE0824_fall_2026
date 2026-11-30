"use strict";

// Start here when building your own catalogue.
const books = ["Hamlet", "Faust", "Mērnieku laiki"];
const list = document.querySelector("#book-list");
const count = document.querySelector("#book-count");
const statusMessage = document.querySelector("#catalogue-status");
const titleInput = document.querySelector("#book-title");
const form = document.querySelector("#book-form");

function renderBooks() {
    list.replaceChildren();
    for (const book of books) {
        const item = document.createElement("li");
        item.textContent = book;
        list.append(item);
    }
    count.textContent = books.length;
}

function addBook(event) {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (title === "") {
        statusMessage.textContent = "Please enter a nonempty title.";
        return;
    }
    books.push(title);
    renderBooks();
    statusMessage.textContent = "Added: " + title;
    titleInput.value = "";
    titleInput.focus();
}

function removeLastBook() {
    if (books.length === 0) {
        statusMessage.textContent = "The collection is already empty.";
        return;
    }
    const removed = books.pop();
    renderBooks();
    statusMessage.textContent = "Removed: " + removed;
}

function clearBooks() {
    books.length = 0;
    renderBooks();
    statusMessage.textContent = "Collection cleared.";
}

form.addEventListener("submit", addBook);
document.querySelector("#remove-last").addEventListener("click", removeLastBook);
document.querySelector("#clear-books").addEventListener("click", clearBooks);
renderBooks();
