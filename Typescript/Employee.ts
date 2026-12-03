/*
Class - Blueprint/structure to create an object

ES 6 - ECMA SCRIPT 6 - 2015

- Class is a collection of properties(variable) and methods(function)
- ClassName should be similar to the fileName (Employee.ts = Employee)
- ClassName should always starts with capital letter. Ex: Employee, EmployeeDept


- Whenever we create a variable inside a class we do not need to mention 
let/const keyword.
- without () - variable/properties
- Whenever you create a function inside a class we do not need to mention 
the "function" keyword to define a menthod inside a class
- with () - Function/Methods


- Access Modifier - It is a permission to access a variable and method outside of a class
- public - Can be accessible anywhere in the project
- private - Can only be accessible inside the same class
- protected - Can be accessible inside the class and inside the child class only
- readonly - Cannot be modified
- static - It doesn't belong to the object. It cannot be accessible by an 
object of a class. We can access static variable or methods directly by using the ClassName.

Ex: - Employee.property, ClassName.method()



Syntax:

class ClassName{

    key:datatype
    key1:datatype

    constructor() - Special function which helps us in terms of initialising the
    value of the variable of a class except static variables. It automatically
    gets called when an object of a class is created. It can take parameter to
    initialize the properties of a class.

    this - Is a keyword which represents the current class object

}


*/

class Employee{

    public empName: string 
    empAge : number
    readonly empId: number
    private empSalary : number
    static companyName = "ABC"

    constructor(name:string, age:number, id:number, salary:number){
        this.empName = name // emp.empName = "Priya"
        this.empAge = age // employee.empAge = 23
        this.empId = id
        this.empSalary = salary
    }


    employeeInformation(){
        console.log(this.empName, this.empAge, this.empId, this.empSalary)
    }

    static displayCompany(){
        console.log(Employee.companyName);
    }


}

let employee = new Employee("Rahul", 23, 101, 60000)

console.log(employee.empAge)
console.log(Employee.companyName);

employee.employeeInformation()

let emp = new Employee("Priya", 24, 102, 70000)
emp.employeeInformation()

let emp1 = new Employee("Payal", 25, 103, 80000)
emp1.employeeInformation()

let emp2 = new Employee("Pooja", 24, 104, 71000)
emp2.employeeInformation()




// function login(username:string){
//     console.log(username);
    
// }

// login("Test")
// login("Admin")
// login("Director")


// Inheritence - Acquiring the properties and methods from the parent class to
// child class - extends

// super - which represents the parent class object


class Department extends Employee{

    deptName:string

    constructor(name:string, age:number, id:number, salary:number, dept:string){
        super(name, age, id, salary)
        this.deptName = dept // dept.deptName = "IT"
    }

    displayInformation(){
        this.employeeInformation()
        console.log(this.deptName)
    }

}

let dept = new Department("Harsha", 25, 110, 100000, "IT")

dept.displayInformation()