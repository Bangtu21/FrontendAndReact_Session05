class Employee{
    public name: string;
    protected company: string;
    private phone: string;
    constructor(name: string, company: string, phone: string){
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo(): void{
        console.log(`Name: ${this.name}, Company: ${this.company}, Điện thoại: ${this.phone}`);
        
    }
}

let first = new Employee("Bàng Trọng Tú", "PTIT", "0943478560");

first.printInfo();

