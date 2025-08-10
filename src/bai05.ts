class Rectangle{
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    set setWidth(width: number) { this.width = width };
    set setHeight(height: number) { this.height = height };
    get getWidth() { return this.width };
    get getHeight() { return this.height };

    area(): number { return this.width * this.height };
    perimeter(): number { return (this.width + this.height)*2 };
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