"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    age;
    species;
    constructor(name, age, species) {
        this.name = name;
        this.age = age;
        this.species = species;
    }
    speak() {
        console.log("Phat ra am thanh");
    }
    get getName() { return this.name; }
    set setName(name) { this.name = name; }
    get getAge() { return this.age; }
    set setAge(age) { this.age = age; }
}
class Dog extends Animal {
    breed;
    constructor(name, age, species, breed) {
        super(name, age, species);
        this.breed = breed;
    }
    speak() {
        console.log("gau gau");
    }
}
class Cat extends Animal {
    breed;
    constructor(name, age, species, breed) {
        super(name, age, species);
        this.breed = breed;
    }
    speak() {
        console.log("meo meo");
    }
}
class Rabbit extends Animal {
    breed;
    constructor(name, age, species, breed) {
        super(name, age, species);
        this.breed = breed;
    }
    speak() {
        console.log("tieng keu cua tho");
    }
}
let randomAnimal = new Animal("cau vang", 10, "pun dog");
randomAnimal.speak();
console.log(randomAnimal.getName);
console.log(randomAnimal.getAge);
//# sourceMappingURL=btth.js.map