var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    Rectangle.prototype.area = function () {
        return this.width * this.height;
    };
    Rectangle.prototype.per = function () {
        return 2 * (this.width + this.height);
    };
    Rectangle.prototype.setWidth = function () {
        return this.width;
    };
    Rectangle.prototype.setHeight = function () {
        return this.height;
    };
    Rectangle.prototype.updateWidthAndHeight = function (width, height) {
        this.width = width;
        this.height = height;
    };
    return Rectangle;
}());
var math = new Rectangle(4, 5);
console.log("Chi\u1EC1u r\u1ED9ng: ".concat(math.setWidth()));
console.log("Chi\u1EC1u d\u00E0i: ".concat(math.setHeight()));
console.log("Di\u1EC7n t\u00EDch: ".concat(math.area()));
console.log("Chu vi: ".concat(math.per()));
console.log("------------------");
math.updateWidthAndHeight(3, 6);
console.log("Sau c\u1EADp nh\u1EADt");
console.log("Chi\u1EC1u r\u1ED9ng: ".concat(math.setWidth()));
console.log("Chi\u1EC1u d\u00E0i: ".concat(math.setHeight()));
console.log("Di\u1EC7n t\u00EDch: ".concat(math.area()));
console.log("Chu vi: ".concat(math.per()));
