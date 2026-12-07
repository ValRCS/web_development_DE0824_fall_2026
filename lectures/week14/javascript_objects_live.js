console.log("Hello Javascript Objects and JSON!");

const book = {
    title: "Mērnieku laiki",
    author: "Reinis un Matīss Kaudzītes",
    year: 1879,
    language: "Latvian",
    first_page: 1,
    text: "Mērnieku laiki is a novel by Latvian authors Reinis and Matīss Kaudzītes, published in 1879. It is considered one of the most important works of Latvian literature and is known for its realistic portrayal of rural life in Latvia during the 19th century."
};
console.log(book.title);       // Mērnieku laiki
console.log(book["year"]);     // 1879
//I can change existing properties of an object using dot notation or bracket notation
//while the object itself is const, the properties of the object can be changed
book.language = "lv";         // Update a property
console.log(book.language);    // lv
//let's print text
console.log(book.text);        // Mērnieku laiki is a novel by Latvian authors Reinis and Matīss Kaudzītes, published in 1879. It is considered one of the most important works of Latvian literature and is known for its realistic portrayal of rural life in Latvia during the 19th century.

//we can use bracket notation to access properties with spaces or special characters in their names
const person = {
    "first name": "John",
    "last name": "Someone",
    age: 30
};
console.log(person["first name"]);   // John
console.log(person["last name"]);    // Someone
console.log(person["age"]);          // 30
//for age we could also use . notation
console.log(person.age);          // 30

//a big advantage of bracket notation is that we can use variables to access properties
const propertyName = "age";
console.log(person[propertyName]);   // 30


//it is very common to use array of objects to represent structured data
const books = [
    { id: 1, title: "Mērnieku laiki", author: "Reinis un Matīss Kaudzītes", year: 1879 },
    { id: 2, title: "Hamlet", author: "William Shakespeare", year: 1603 },
    { id: 3, title: "Pride and Prejudice", author: "Jane Austen", year: 1813 },
    { id: 4, title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 },
    { id: 5, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
];
//we have a for of loop to iterate over the array of objects
//we do not need index to access the elements of the array, we can directly access the object
for (const book of books) {
    console.log(book.title + " — " + book.author);
    //you can do more stuff with individual books here, like accessing other properties or calling methods if they exist
}
console.log(books[0].title); // Mērnieku laiki

//lets create a function to create a book
//we also want default css class for the book card, so we can style it later
function createBookCard(book, className = "book-card") {
    const article = document.createElement("article");
    const heading = document.createElement("h3");
    const details = document.createElement("p");
    heading.textContent = book.title;
    details.textContent = book.author + " · " + book.year;
    article.append(heading, details);
    article.classList.add(className);
    return article;
}

//let's make some cards
const bookCardsContainer = document.getElementById("book-cards-container");
//it is possible i did tno find the container, so let's check if it exists before we try to append to it
if (!bookCardsContainer) {
    console.error("Could not find book cards container");
}
for (const book of books) {
    const bookCard = createBookCard(book);
    bookCardsContainer.appendChild(bookCard);
}

function findBooks(books, query) {
    const matches = []; //very typical in all of programming 
    //we first create some empty container in this case array
    //to hold the results of some action here search
    //we clear up the query
    const term = query.trim().toLowerCase();
    for (const book of books) {
        const title = book.title.toLowerCase();
        const author = book.author.toLowerCase();
        if (title.includes(term) || author.includes(term)) {
            matches.push(book);
        }
    }
    return matches;
}

//lets add an event listener to search button click
const searchButton = document.getElementById("search-button");


//if we do not write function in the event listener, we can use arrow function syntax
// it is a shorthand for function() { ... } and it does not have its own this, arguments, super, or new.target
searchButton.addEventListener("click", () => {
    const searchInput = document.getElementById("search-input");
    const query = searchInput.value;
    const results = findBooks(books, query);
    //clear previous results
    const resultsContainer = document.getElementById("search-results-container");
    //quick way to clear everything
    resultsContainer.innerHTML = "";
    //display new results
    for (const book of results) {
        const bookCard = createBookCard(book);
        resultsContainer.appendChild(bookCard);
    }
});