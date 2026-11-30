//lets look at arrays in Javascript 
//and also explore more event types in Javascript
console.log("Arrays and events revisited");

const books = ["Hamlet", "Faust", "Mērnieku laiki"];
//Note already how we access individual books in the array using their index, starting from 0
console.log(`First book with index 0: ${books[0]}`);     // Hamlet
console.log(`Second book with index 1: ${books[1]}`);     // Faust
console.log(`Number of books: ${books.length}`); // 3

console.log("Reading index 3 which is out of bounds: " + books[3]); // undefined

//let's define a function that creates and adds an element (by default li)
//to parent element
//with some text content
function addElementToParent(parent, textContent, elementType = "li") {
    //so essentially we create an element not attached to anything yet, 
    const element = document.createElement(elementType);
    // then we set its text content
    element.textContent = textContent;
    //, and finally we append it to the parent element
    parent.appendChild(element);
}

//now that we have this function we can utilize it to add element to the <ul id="bookList"></ul> element
//we want when addBookBtn is clicked taken from the input field and added to the list

const addBookBtn = document.getElementById("addBookBtn");
const bookInput = document.getElementById("bookInput");
const bookList = document.getElementById("bookList");

addBookBtn.addEventListener("click", () => {
    const bookTitle = bookInput.value.trim(); //we do a little bit of cleanup first
    if (bookTitle) {
        addElementToParent(bookList, bookTitle);
        // bookInput.value = ""; //we clean the book input field at the same time
    }
}); 

//let's add another listener this time to const bookInput = document.getElementById("bookInput");
bookInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        // we do a little bit of cleanup first
        const bookTitle = bookInput.value.trim();
        if (bookTitle) {
            addElementToParent(bookList, bookTitle);
            // bookInput.value = "";
        }
    }
    //you could handle other keys here
    //such as Escape to clear the input field, etc.
    //lets do Escape to clear the input field
    // if (event.key === "Escape") {
    //     console.log("Escape key pressed, clearing input field");    
    //     bookInput.value = "";
    // }
    //TODO why Escape is not picked up by event listenere?
    //hypothesis is that Browser is handling it before it reaches the event listener, so we need to check if we can prevent default behavior
    // event.preventDefault();
});


//let's continue by adding event handler to <button id="useDefaultBookList">Use Default Book List</button>
//to populate the <ul id="bookList"></ul> with the default book list
const useDefaultBookListButton = document.getElementById("useDefaultBookList");

//lets add a function that clears a parent element of all its children
function clearParentElement(parent) {
    while (parent.firstChild) { //so essentially while there is a first child, we remove it, and then the next first child becomes the next child, and so on until there are no more children
        parent.removeChild(parent.firstChild);
    }
}

//now we know how to add books from our book array
//we add event listener to this button to populate the list with the default books
useDefaultBookListButton.addEventListener("click", () => {
    //first we clear the list
    clearParentElement(bookList);
    //then we add the default books
    //lets use a classical for loop to iterate over the books array
    for (let i = 0; i < books.length; i++) {
        console.log(`Adding book with index ${i}: ${books[i]}`);
        addElementToParent(bookList, books[i]);
    }
});

//now it is super easy to clear all books it is less work than add extra books
//we need clearBooksBtn
const clearBooksBtn = document.getElementById("clearBooksBtn");

clearBooksBtn.addEventListener("click", () => {
    console.log("Clearing all books from the list");
    clearParentElement(bookList);
});

//finally we will use removeLastBookBtn" to remove last book from the list
const removeLastBookBtn = document.getElementById("removeLastBookBtn");

removeLastBookBtn.addEventListener("click", () => {
    //so we check if bookList actually has any children, if it does we remove the last one
    if (bookList.lastChild) {
        console.log(`Removing last book: ${bookList.lastChild.textContent}`);
        bookList.removeChild(bookList.lastChild);
    }
});

//let's add a body listener for delete key to remove last book from the list
document.body.addEventListener("keydown", (event) => {
    if (event.key === "Delete") {
        console.log("Delete key pressed, removing last book");
        if (bookList.lastChild) {
            bookList.removeChild(bookList.lastChild);
        }
    }
});

//let's show difference between input and change
    // <p>Type in the input field below to see the difference between <code>input</code> and <code>change</code> events.</p>
    // <input type="text" id="eventInput" placeholder="Type something...">
    // <p id="inputEventMessage">Input event message will appear here.</p>
    // <p id="changeEventMessage">Change event message will appear here.</p>

const eventInput = document.getElementById("eventInput");
const inputEventMessage = document.getElementById("inputEventMessage");
const changeEventMessage = document.getElementById("changeEventMessage");

eventInput.addEventListener("input", () => {
    console.log(`Input event: ${eventInput.value}`);
    inputEventMessage.textContent = `Input event: ${eventInput.value}`;
});

eventInput.addEventListener("change", () => {
    console.log(`Change event: ${eventInput.value}`);
    changeEventMessage.textContent = `Change event: ${eventInput.value}`;
});

//letss add an array that saves these mouse droppings
const mouseDroppings = [];

//finally let's add mouse dropping when we move around the screen with mouse
document.addEventListener("mousemove", (event) => {
    console.log(`Mouse moved to: ${event.clientX}, ${event.clientY}`);
    //we will we add both coordinates
    mouseDroppings.push({ x: event.clientX, y: event.clientY }); //we weill create an object with x and y properties and push it to the array
    //think of the possibilities of using this to create a drawing application, or a game where you follow the mouse, etc.
});