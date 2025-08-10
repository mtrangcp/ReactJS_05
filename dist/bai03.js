"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    name;
    company;
    phone;
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printfInfo() {
        console.log(`Name: ${this.name} - Company: ${this.company} - Phone: ${this.phone}`);
    }
}
let objEmp = new Employee("Nguyen Van A", "Sam Sung", "0987654321");
objEmp.printfInfo();
//# sourceMappingURL=bai03.js.map