class Book{
    private title: string;
    private author: string;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    get getTitle() { return this.title };
    get getAuthor() { return this.author };
}

class Library {
    books: Book[];

    constructor(books: Book[]) { this.books = books; }
    addBook(book: Book) {  this.books.push(book);}
    showBook(obj: Library) {
        obj.books.forEach(el => {
            console.log(`${el.getTitle} - ${el.getAuthor}`);
        });
    }
}

let library = new Library([]);
for (let i = 0; i < 5; i++){
    let obj = new Book(`Conan tap ${i + 1}`, "Aoyama");
    library.addBook(obj);
}

library.showBook(library);