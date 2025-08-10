"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    id;
    name;
    year;
    company;
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    get getYear() { return this.year; }
    get getCompany() { return this.company; }
}
let newObj = new Vehicle(1, "xe dap", 2025, "honda");
console.log(`${newObj.id} - ${newObj.name} - ${newObj.getYear} - ${newObj.getCompany}`);
//# sourceMappingURL=bai04.js.map