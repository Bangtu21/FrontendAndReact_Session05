var vehicle = /** @class */ (function () {
    function vehicle(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    return vehicle;
}());
var one = new vehicle("BMW", 2024, "BMW GROUP");
var two = new vehicle("Mercedes", 2026, "MERCEDES-BEN GROUP");
console.log("Xe 1: Name: ".concat(one.name, ", n\u0103m s\u1EA3n xu\u1EA5t: ").concat(one.year, ", thu\u1ED9c c\u00F4ng ty: ").concat(one.company));
console.log("Xe 2: Name: ".concat(two.name, ", n\u0103m s\u1EA3n xu\u1EA5t: ").concat(two.year, ", thu\u1ED9c c\u00F4ng ty: ").concat(two.company));
