"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    set setWidth(width) { this.width = width; }
    ;
    set setHeight(height) { this.height = height; }
    ;
    get getWidth() { return this.width; }
    ;
    get getHeight() { return this.height; }
    ;
    area() { return this.width * this.height; }
    ;
    perimeter() { return (this.width + this.height) * 2; }
    ;
}
let obj = new Rectangle(2, 3);
console.log(`
    Chieu dai: ${obj.getWidth}
    Chieu rong: ${obj.getHeight}
    Chu vi: ${obj.perimeter()}
    Dien tich: ${obj.area()}
`);
obj.setWidth = 5;
obj.setHeight = 5;
console.log(`
    Sau thay doi: 
    Chieu dai: ${obj.getWidth}
    Chieu rong: ${obj.getHeight}
    Chu vi: ${obj.perimeter()}
    Dien tich: ${obj.area()}
`);
//# sourceMappingURL=bai05.js.map