"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    title;
    author;
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    get getTitle() { return this.title; }
    ;
    get getAuthor() { return this.author; }
    ;
}
class Library {
    books;
    constructor(books) { this.books = books; }
    addBook(book) { this.books.push(book); }
    showBook(obj) {
        obj.books.forEach(el => {
            console.log(`${el.getTitle} - ${el.getAuthor}`);
        });
    }
}
let library = new Library([]);
for (let i = 0; i < 5; i++) {
    let obj = new Book(`Conan tap ${i + 1}`, "Aoyama");
    library.addBook(obj);
}
library.showBook(library);
//# sourceMappingURL=bai06.js.map