class Rectangle{
    private width: number;
    private height: number;
    constructor(width: number, height: number){
        this.width = width;
        this.height = height;
    }
    area(): number{ //diện tích
        return this.width * this.height;
    }
    per(): number{ //chu vi
        return 2 * (this.width + this.height);
    }
    setWidth(): number{
        return this.width;
    }
    setHeight(): number{
        return this.height;
    }
    updateWidthAndHeight(width: number, height: number): void{
        this.width = width;
        this.height = height;
    }
}

let math = new Rectangle(4,5);

console.log(`Chiều rộng: ${math.setWidth()}`);
console.log(`Chiều dài: ${math.setHeight()}`);
console.log(`Diện tích: ${math.area()}`);
console.log(`Chu vi: ${math.per()}`);
console.log(`------------------`);
math.updateWidthAndHeight(3,6)
console.log(`Sau cập nhật`);
console.log(`Chiều rộng: ${math.setWidth()}`);
console.log(`Chiều dài: ${math.setHeight()}`);
console.log(`Diện tích: ${math.area()}`);
console.log(`Chu vi: ${math.per()}`);
