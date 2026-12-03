// class Employee1{

//     companyName = "ABC"

//     constructor(name, age, id, salary){
//         this.empName = name // emp.empName = "Priya"
//         this.empAge = age // employee.empAge = 23
//         this.empId = id
//         this.empSalary = salary
//     }


//     employeeInformation(){
//         console.log(this.empName, this.empAge, this.empId, this.empSalary)
//     }

//     static displayCompany(){
//         console.log(Employee1.companyName);
//     }


// }

// let employee = new Employee1("Rahul", 23, 101, 60000)

// console.log(employee.empAge)
// console.log(Employee1.companyName);

// employee.employeeInformation()

// let emp = new Employee1("Priya", 24, 102, 70000)
// emp.employeeInformation()

// let emp1 = new Employee1("Payal", 25, 103, 80000)
// emp1.employeeInformation()

// let emp2 = new Employee1("Pooja", 24, 104, 71000)
// emp2.employeeInformation()




// // function login(username:string){
// //     console.log(username);
    
// // }

// // login("Test")
// // login("Admin")
// // login("Director")


// // Inheritence - Acquiring the properties and methods from the parent class to
// // child class - extends

// // super - which represents the parent class object


// class Department extends Employee1{

//     deptName

//     constructor(name, age, id, salary, dept){
//         super(name, age, id, salary)
//         this.deptName = dept // dept.deptName = "IT"
//     }

//     displayInformation(){
//         this.employeeInformation()
//         console.log(this.deptName)
//     }

// }

// let dept = new Department("Harsha", 25, 110, 100000, "IT")

// dept.displayInformation()