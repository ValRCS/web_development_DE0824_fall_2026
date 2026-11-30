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



//let's continue by adding event handler to <button id="useDefaultBookList">Use Default Book List</button>
//to populate the <ul id="bookList"></ul> with the default book list
const useDefaultBookListButton = document.getElementById("useDefaultBookList");


