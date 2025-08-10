"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    title;
    author;
    id;
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    get getTitle() { return this.title; }
    ;
    get getAuthor() { return this.author; }
    ;
    get getId() { return this.id; }
    ;
    set setTitle(title) { this.title = title; }
    ;
    set setAuthor(author) { this.author = author; }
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
    updateBook(id, obj, book) {
        let index = obj.books.findIndex(el => el.getId === id);
        if (index !== -1) {
            obj.books[index] = book;
            console.log("Update thanh cong");
        }
        else {
            console.log("Khong tim thay id: ", id);
        }
    }
}
let library = new Library([]);
for (let i = 0; i < 5; i++) {
    let obj = new Book(i + 1, `Conan tap ${i + 1}`, "Aoyama");
    library.addBook(obj);
}
library.showBook(library);
let newObj = new Book(3, "Conan tap 7", "AAAAAAAAA");
library.updateBook(3, library, newObj);
console.log("Sau thay doi: ");
library.showBook(library);
//# sourceMappingURL=bai07.js.map