var Book = /** @class */ (function () {
    function Book(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    Book.prototype.setId = function () {
        return this.id;
    };
    Book.prototype.setTitle = function () {
        return this.title;
    };
    Book.prototype.setAuthor = function () {
        return this.author;
    };
    Book.prototype.changeTitle = function (newTitle) {
        this.title = newTitle;
    };
    Book.prototype.changeAuthor = function (newAuthor) {
        this.author = newAuthor;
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
    // tìm sách
    Library.prototype.searchBook = function (title) {
        var check = false;
        for (var i = 0; i < this.books.length; i++) {
            if (this.books[i].setTitle() === title) {
                console.log("S\u00E1ch: ".concat(this.books[i].setTitle(), ", t\u00E1c gi\u1EA3: ").concat(this.books[i].setAuthor()));
                check = true;
            }
        }
        if (check == false) {
            console.log("Khoong t\u00ECm th\u1EA5y s\u00E1ch");
        }
    };
    return Library;
}());
var book1 = new Book(1, "Đất Nước", "Nguyễn Khoa Điềm");
var book2 = new Book(2, "Chí Phèo", "Nam Cao");
var book3 = new Book(3, "Vợ Nhặt", "Kim Lân");
var book4 = new Book(4, "Lão Hạc", "Nam Cao");
var book5 = new Book(5, "Tắt Đèn", "Ngô Tất Tố");
var library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.printfBook();
console.log("Timf s\u00E1ch");
library.searchBook("Đất Nước");
