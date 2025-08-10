class Vehicle{
    readonly id: number
    public name: string;
    protected year: number;
    private company: string;
    constructor(id: number, name: string, year: number, company: string){
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    printInfo(): void{
        console.log(`Id: ${this.id}, Name: ${this.name}, Year: ${this.year}, Company: ${this.company}`);
        
    }
}

let v1 = new Vehicle(1, "BMW", 2024, "BMW GROUP");

v1.printInfo();

