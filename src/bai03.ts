class Employee {
    public name: string;
    protected company: string;
    private phone: string;

    constructor(name: string, company: string, phone: string) {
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
