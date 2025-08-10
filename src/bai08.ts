class Book{
    private title: string;
    private author: string;
    private id: number;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    get getTitle() { return this.title };
    get getAuthor() { return this.author };
    get getId() { return this.id };

    set setTitle(title: string) { this.title = title };
    set setAuthor(author: string) { this.author = author };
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

    updateBook(id: number, obj: Library, book: Book) {
        let index = obj.books.findIndex(el => el.getId === id);
        if (index !== -1) {
            obj.books[index] = book;
            console.log("Update thanh cong");
        } else {
            console.log("Khong tim thay id: ", id);
        }
    }

    findBook(searchName: string, library: Library): Book[] {
        return library.books.filter(el => el.getTitle.includes(searchName));
    }
}

let library = new Library([]);
for (let i = 0; i < 5; i++){
    let obj = new Book(i+1, `Conan tap ${i + 1}`, "Aoyama");
    library.addBook(obj);
}

let newObj = new Book(3, "Doraemon 7", "AAAAAAAAA");
library.updateBook(3, library, newObj);
console.log(library.findBook("nan", library));