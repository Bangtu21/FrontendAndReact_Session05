class vehicle{
    name: string;
    year: number;
    company: string;
    constructor(name: string, year: number, company: string){
        this.name = name;
        this.year = year;
        this.company = company;
    }
}

let one = new vehicle("BMW", 2024, "BMW GROUP");
let two = new vehicle("Mercedes", 2026, "MERCEDES-BEN GROUP");

console.log(`Xe 1: Name: ${one.name}, năm sản xuất: ${one.year}, thuộc công ty: ${one.company}`);
console.log(`Xe 2: Name: ${two.name}, năm sản xuất: ${two.year}, thuộc công ty: ${two.company}`);
