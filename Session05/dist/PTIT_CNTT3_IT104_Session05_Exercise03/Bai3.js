var Employee = /** @class */ (function () {
    function Employee(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    Employee.prototype.printInfo = function () {
        console.log("Name: ".concat(this.name, ", Company: ").concat(this.company, ", \u0110i\u1EC7n tho\u1EA1i: ").concat(this.phone));
    };
    return Employee;
}());
var first = new Employee("Bàng Trọng Tú", "PTIT", "0943478560");
first.printInfo();
