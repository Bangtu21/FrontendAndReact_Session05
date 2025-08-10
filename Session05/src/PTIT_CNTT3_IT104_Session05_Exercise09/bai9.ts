// class Book{
//     private id: number;
//     private title: string;
//     private author: string;
//     constructor(id: number, title: string, author: string){
//         this.id = id;
//         this.title = title;
//         this.author = author;
//     }
//     setId(): number{
//         return this.id;
//     }
//     setTitle(): string{
//         return this.title;
//     }
//     setAuthor(): string{
//         return this.author;
//     }
//     changeTitle(newTitle: string): void{
//         this.title = newTitle;
//     }
//     changeAuthor(newAuthor: string): void{
//         this.author = newAuthor;
//     }
// }

// class Library{
//     books: Book[] = [];

//     //theem sachs
//     addBook(book: Book): void{
//         this.books.push(book)
//     }
//     //in
//     printfBook(){
//         for(let i=0; i<this.books.length; i++){
//             console.log(`Sách: ${this.books[i].setTitle()}, tác giả: ${this.books[i].setAuthor()}`);
            
//         }
        
//     }
//     // sửa thông tin
//     updateBookById(id: number, title: string, author: string): void{
//         for(let i=0; i<this.books.length; i++){
//             if(this.books[i].setId() === id){
//                 this.books[i].changeTitle(title);
//                 this.books[i].changeAuthor(author);
//                 return;
//             }
//         }
//         console.log(`Khoong tìm thấy id sách`);
//     }
//     // hàm xóa
//     deleteBookById(id: number): void{
//         let check=false;
//         for(let i=0; i<this.books.length; i++){
//             if(this.books[i].setId() == id){
//                 this.books.splice(i, 1);
//                 console.log(`Đã xóa`);
//                 check=true;
//                 break;
//             }
//         }
//         if(check==false){
//             console.log(`Không tìm thấy id`);
//         }        
//     }
// }

// let book1 = new Book(1, "Đất Nước", "Nguyễn Khoa Điềm");
// let book2 = new Book(2, "Chí Phèo", "Nam Cao");
// let book3 = new Book(3, "Vợ Nhặt", "Kim Lân");
// let book4 = new Book(4, "Lão Hạc", "Nam Cao");
// let book5 = new Book(5, "Tắt Đèn", "Ngô Tất Tố");

// let library = new Library();

// library.addBook(book1);
// library.addBook(book2);
// library.addBook(book3);
// library.addBook(book4);
// library.addBook(book5);

// library.printfBook();

// library.updateBookById(1, "Sóng", "Xuân Quỳnh");
// console.log(`Sau khi thay đổi`);
// library.printfBook();

// library.deleteBookById(3);
// console.log(`Sau xóa`);
// library.printfBook();


