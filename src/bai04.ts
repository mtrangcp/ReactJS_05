class Vehicle {
    readonly id: number;
    public name: string;
    protected year: number;
    private company: string;

    constructor(id: number, name: string, year: number, company: string) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

    get getYear() {  return this.year; }
    get getCompany() {  return this.company; }
}

let newObj = new Vehicle(1, "xe dap", 2025, "honda");
console.log(`${newObj.id} - ${newObj.name} - ${newObj.getYear} - ${newObj.getCompany}`);
