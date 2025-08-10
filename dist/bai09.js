"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    title;
    author;
    id;
    year;
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
    get getTitle() { return this.title; }
    ;
    get getAuthor() { return this.author; }
    ;
    get getId() { return this.id; }
    ;
    get getYear() { return this.year; }
    ;
    set setTitle(title) { this.title = title; }
    ;
    set setAuthor(author) { this.author = author; }
    ;
    set setYear(year) { this.year = year; }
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
    findBook(searchName, library) {
        return library.books.filter(el => el.getTitle.includes(searchName));
    }
}
let library = new Library([]);
for (let i = 0; i < 5; i++) {
    let obj = new Book(i + 1, `Conan tap ${i + 1}`, "Aoyama", 2025);
    library.addBook(obj);
}
updateBookById(3, "Doraemon tap 3", "Yoshida", 2025);
deleteBookById(4);
library.showBook(library);
function updateBookById(id, newTitle, newAuthor, newYear) {
    let index = library.books.findIndex(el => el.getId === id);
    let newObj = new Book(id, newTitle, newAuthor, newYear);
    library.books[index] = newObj;
}
function deleteBookById(id) {
    let index = library.books.findIndex(el => el.getId === id);
    library.books.splice(index, 1);
}
//# sourceMappingURL=bai09.js.map