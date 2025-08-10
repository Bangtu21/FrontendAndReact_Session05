class Book{
    private title: string;
    private author: string;
    constructor(title: string, author: string){
        this.title = title;
        this.author = author;
    }
    setTitle(): string{
        return this.title;
    }
    setAuthor(): string{
        return this.author;
    }
}

class Library{
    books: Book[] = [];

    //theem sachs
    addBook(book: Book): void{
        this.books.push(book)
    }
    //in
    printfBook(){
        for(let i=0; i<this.books.length; i++){
            console.log(`Sách: ${this.books[i].setTitle()}, tác giả: ${this.books[i].setAuthor()}`);
            
        }
        
    }
}

let book1 = new Book("Đất Nước", "Nguyễn Khoa Điềm");
let book2 = new Book("Chí Phèo", "Nam Cao");
let book3 = new Book("Vợ Nhặt", "Kim Lân");
let book4 = new Book("Lão Hạc", "Nam Cao");
let book5 = new Book("Tắt Đèn", "Ngô Tất Tố");

let library = new Library();

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);

library.printfBook();