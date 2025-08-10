"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    age;
    email;
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
}
let arr = [];
arr.push(new Student(1, 10, "hs1@gmail.com"));
arr.push(new Student(2, 11, "hs2@gmail.com"));
arr.push(new Student(3, 13, "hs3@gmail.com"));
arr.forEach(el => console.log(`id: ${el.id} - Tuoi: ${el.age} - Email: ${el.email}`));
//# sourceMappingURL=bai02.js.map