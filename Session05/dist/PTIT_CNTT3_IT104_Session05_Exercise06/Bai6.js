var Book = /** @class */ (function () {
    function Book(title, author) {
        this.title = title;
        this.author = author;
    }
    Book.prototype.setTitle = function () {
        return this.title;
    };
    Book.prototype.setAuthor = function () {
        return this.author;
    };
    return Book;
}());
var Library = /** @class */ (function () {
    function Library() {
        this.books = [];
    }
    //theem sachs
    Library.prototype.addBook = function (book) {
        this.books.push(book);
    };
    //in
    Library.prototype.printfBook = function () {
        for (var i = 0; i < this.books.length; i++) {
            console.log("S\u00E1ch: ".concat(this.books[i].setTitle(), ", t\u00E1c gi\u1EA3: ").concat(this.books[i].setAuthor()));
        }
    };
    return Library;
}());
var book1 = new Book("Đất Nước", "Nguyễn Khoa Điềm");
var book2 = new Book("Chí Phèo", "Nam Cao");
var book3 = new Book("Vợ Nhặt", "Kim Lân");
var book4 = new Book("Lão Hạc", "Nam Cao");
var book5 = new Book("Tắt Đèn", "Ngô Tất Tố");
var library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.printfBook();
