class Book{
    private title: string;
    private author: string;
    private id: number;
    private year: number;

    constructor(id: number, title: string, author: string, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }

    get getTitle() { return this.title };
    get getAuthor() { return this.author };
    get getId() { return this.id };
    get getYear() { return this.year };

    set setTitle(title: string) { this.title = title };
    set setAuthor(author: string) { this.author = author };
    set setYear(year: number) { this.year = year };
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
    let obj = new Book(i+1, `Conan tap ${i + 1}`, "Aoyama", 2025);
    library.addBook(obj);
}

updateBookById(3, "Doraemon tap 3", "Yoshida", 2025);
deleteBookById(4);
library.showBook(library);

function updateBookById(id: number, newTitle: string, newAuthor: string, newYear: number) {
    let index = library.books.findIndex(el => el.getId === id);
    let newObj = new Book(id, newTitle, newAuthor, newYear);

    library.books[index] = newObj;
}

function deleteBookById(id: number) {
    let index = library.books.findIndex(el => el.getId === id);
    library.books.splice(index, 1);
}
