var Vehicle = /** @class */ (function () {
    function Vehicle(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    Vehicle.prototype.printInfo = function () {
        console.log("Id: ".concat(this.id, ", Name: ").concat(this.name, ", Year: ").concat(this.year, ", Company: ").concat(this.company));
    };
    return Vehicle;
}());
var v1 = new Vehicle(1, "BMW", 2024, "BMW GROUP");
v1.printInfo();
