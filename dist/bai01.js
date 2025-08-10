"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    year;
    company;
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
}
let oto = new Vehicle("O to", 2025, "Hon da");
let xeMay = new Vehicle("Xe may", 2025, "Yamaha");
console.log(`Ten: ${oto.name} - Nam sx: ${oto.year} - Hang xe: ${oto.company}`);
console.log(`Ten: ${xeMay.name} - Nam sx: ${xeMay.year} - Hang xe: ${xeMay.company}`);
//# sourceMappingURL=bai01.js.map