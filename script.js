// Array of tem Employee

const employee = [
    {name : "Arpit", department : "CSE" , salary : 30000} , 
    {name : "Manik", department : "IT" , salary : 30000} , 
    {name : "Kunal", department : "IT" , salary : 10000} , 
    {name : "Aryan", department : "TECH" , salary : 40000} , 
    {name : "Ayush", department : "IT" , salary : 60000} , 
    {name : "Deepak" , department : "CSE" , salary : 20000} , 
    {name : "Vaibhav", department : "IT" , salary : 30000} , 
    {name : "Rohan", department : "CSE" , salary : 50000} , 
    {name : "Mayank", department : "TECH" , salary : 20000} , 
    {name : "Aarav", department : "CSE" , salary : 30000} , 
];

// filter by departmentt

let employee_details = employee.filter((item) => {return item.department == 'IT'}) ;
console.log(employee_details);

// Sum of alll salary
let totalsalary = 0 ;
// employee.foreach( (detail) => 
//     totalSalary = totalSalary +  detail.salary
// );
// console.log(totalSalary) ;

for(let i=0;i<employee.length;i++){
    totalsalary += employee[i].salary;
}

console.log("Total Salary is : " + totalsalary) ; 

// sorting 
let user = employee.sort((a, b) => a.name.localeCompare(b.name)) ; 
console.log(user); 

