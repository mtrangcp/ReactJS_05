class Animal {
    private name: string;
    protected age: number;
    public species: string;

    constructor(name: string, age: number, species: string) {
        this.name = name;
        this.age = age;
        this.species = species;
    }

    speak():void {
        console.log("Phat ra am thanh");
    }
    get getName() { return this.name }
    set setName(name: string) { this.name = name; }
    get getAge() { return this.age }
    set setAge( age:number ){ this.age = age}
}

class Dog extends Animal{
    public breed: string;
    constructor(name:string, age: number, species: string, breed:string) {
        super(name, age, species);
        this.breed = breed;
    }
    speak(): void {
        console.log("gau gau");
    }
}

class Cat extends Animal{
    public breed: string;
    constructor(name:string, age: number, species: string, breed:string) {
        super(name, age, species);
        this.breed = breed;
    }
    speak(): void {
        console.log("meo meo");
    }
}

class Rabbit extends Animal{
    public breed: string;
    constructor(name:string, age: number, species: string, breed:string) {
        super(name, age, species);
        this.breed = breed;
    }
    speak(): void {
        console.log("tieng keu cua tho");
    }
}

let randomAnimal = new Animal("cau vang", 10, "pun dog");
randomAnimal.speak();
console.log(randomAnimal.getName);
console.log(randomAnimal.getAge);
