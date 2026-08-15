// Salary Calculator
let basicSalary = 30000;
let hra = basicSalary * 0.20;
let da = basicSalary * 0.10;
let grossSalary = basicSalary + hra + da;
let tax = grossSalary * 0.05;
let netSalary = grossSalary - tax;

console.log("Basic Salary: ₹" + basicSalary);
console.log("HRA (20%): ₹" + hra);
console.log("DA (10%): ₹" + da);
console.log("Gross Salary: ₹" + grossSalary);
console.log("Tax (5%): ₹" + tax);
console.log("Net Salary: ₹" + netSalary);


// Increment Operators & Precedence
let a2 = 5;
let b2 = a2++ + ++a2 * 2;
console.log("a:", a2);
console.log("b:", b2);


// Loose (==) vs Strict (===) Equality
console.log(5 == "5");
console.log(5 === "5");
console.log(0 == false);
console.log(0 === false);
console.log(null == undefined);
console.log(null === undefined);


// Logical Operators & Short-Circuiting
let x4 = 10;
let y4 = 0;
let z4 = "Hello";

console.log(x4 > 5 && y4 > 0);
console.log(x4 > 5 || y4 > 0);
console.log(!y4);
console.log(y4 || z4);
console.log(x4 && z4);


// Employee Bonus Eligibility
let empRating = 4.5;
let yearsOfService = 3;
let bonus = 0;

if (empRating >= 4.5 && yearsOfService >= 3) {
    bonus = 20000;
} else if (empRating >= 4.0 && yearsOfService >= 2) {
    bonus = 10000;
} else if (empRating >= 3.5) {
    bonus = 5000;
} else {
    bonus = 0;
}

console.log("Performance Rating: " + empRating);
console.log("Years of Service: " + yearsOfService);
console.log("Bonus Awarded: ₹" + bonus);


// Traffic Light Signal Simulator
let signalColor = "Yellow";

if (signalColor === "Red") {
    console.log("Action: Stop immediately!");
} else if (signalColor === "Yellow") {
    console.log("Action: Slow down and prepare to stop.");
} else if (signalColor === "Green") {
    console.log("Action: Go ahead!");
} else {
    console.log("Action: Invalid signal color.");
}


// Number Printing with Even/Odd Check
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i + " is Even");
    } else {
        console.log(i + " is Odd");
    }
}


// Countdown Timer
let countdown = 5;
while (countdown > 0) {
    console.log("Counting down: " + countdown);
    countdown--;
}
console.log("Blastoff!");


// Shopping Cart Total
let itemPrices = [499, 1299, 250, 899, 1500];
let totalPrice = 0;

for (let i = 0; i < itemPrices.length; i++) {
    totalPrice += itemPrices[i];
}
console.log("Item Prices: " + itemPrices.join(", "));
console.log("Total Cart Price: ₹" + totalPrice);


// Print Object Properties
let userProfile = {
    username: "alex99",
    email: "alex@example.com",
    role: "Admin",
    status: "Active"
};

for (let prop in userProfile) {
    console.log(prop + ": " + userProfile[prop]);
}


// Bill Calculator Function
function calculateTotalBill(unitPrice, quantity, discountPercentage) {
    let subtotal = unitPrice * quantity;
    let discountAmount = subtotal * (discountPercentage / 100);
    let finalAmount = subtotal - discountAmount;
    return finalAmount;
}

let bill = calculateTotalBill(500, 4, 10);
console.log("Final Payable Amount: ₹" + bill);


// Check Even or Odd Function
function checkEvenOdd(number) {
    if (number % 2 === 0) {
        return number + " is Even";
    } else {
        return number + " is Odd";
    }
}

console.log(checkEvenOdd(14));
console.log(checkEvenOdd(27));


// Filter Even Numbers Array
let mixedNumbers = [12, 7, 22, 15, 40, 9, 18];
let evenNumbers = [];

for (let i = 0; i < mixedNumbers.length; i++) {
    if (mixedNumbers[i] % 2 === 0) {
        evenNumbers.push(mixedNumbers[i]);
    }
}

console.log("Original Numbers: " + mixedNumbers);
console.log("Filtered Even Numbers: " + evenNumbers);


// Callback Calculator
function addNumbers(a, b) {
    return a + b;
}

function multiplyNumbers(a, b) {
    return a * b;
}

function executeOperation(num1, num2, operationCallback) {
    return operationCallback(num1, num2);
}

console.log("Addition Result (15 + 25): " + executeOperation(15, 25, addNumbers));
console.log("Multiplication Result (6 * 7): " + executeOperation(6, 7, multiplyNumbers));


// Higher-Order Callback Filter
function customFilter(array, testCallback) {
    let result = [];
    for (let i = 0; i < array.length; i++) {
        if (testCallback(array[i])) {
            result.push(array[i]);
        }
    }
    return result;
}

function isGreaterThanEighteen(age) {
    return age >= 18;
}

let ageList = [12, 21, 16, 30, 18, 14, 25];
let eligibleAges = customFilter(ageList, isGreaterThanEighteen);
console.log("Original Ages: " + ageList);
console.log("Ages >= 18: " + eligibleAges);


// Order ID Generator
function* orderIdGenerator() {
    let currentId = 1001;
    while (true) {
        yield "ORD-" + currentId++;
    }
}

const idGen = orderIdGenerator();
console.log("Generated ID 1: " + idGen.next().value);
console.log("Generated ID 2: " + idGen.next().value);
console.log("Generated ID 3: " + idGen.next().value);


// Spread Operator
const frontendSkills = ["HTML", "CSS", "JavaScript"];
const backendSkills = ["Node.js", "Express", "MongoDB"];
const allSkills = [...frontendSkills, ...backendSkills];

console.log("Combined Skills Array:", allSkills);

const personalInfo = { name: "Rahul", age: 24 };
const jobInfo = { role: "Full Stack Developer", salary: 60000 };
const employeeProfile = { ...personalInfo, ...jobInfo };

console.log("Combined Profile Object:", employeeProfile);


// Array Destructuring
const colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
const [firstColor, secondColor, ...otherColors] = colors;

console.log("First Color:", firstColor);
console.log("Second Color:", secondColor);
console.log("Other Colors:", otherColors);


// Object Destructuring
const book = {
    title: "JavaScript Fundamentals",
    author: "Jane Doe",
    price: 499
};

const { title, author, price, rating: bookRating = 4.8 } = book;

console.log("Book Title:", title);
console.log("Author:", author);
console.log("Price: ₹" + price);
console.log("Rating (Default):", bookRating);


// Complex Nested Destructuring
const studentRecord = {
    rollNo: 101,
    studentName: "Priya",
    academicDetails: {
        departmentName: "Software Engineering",
        semester: 6
    },
    city: "Bangalore"
};

const {
    studentName,
    academicDetails: { departmentName, semester },
    city
} = studentRecord;

console.log("Student Name:", studentName);
console.log("Department:", departmentName);
console.log("Semester:", semester);
console.log("City:", city);


// Student Management Console Program
const students = [
    { id: 101, name: "Aarav", department: "ECE", marks: 85 },
    { id: 102, name: "Bhavna", department: "CSE", marks: 78 },
    { id: 103, name: "Chetan", department: "ECE", marks: 92 },
    { id: 104, name: "Divya", department: "MECH", marks: 64 },
    { id: 105, name: "Esha", department: "ECE", marks: 88 }
];

function printAllStudents(studentList) {
    console.log("\n--- All Registered Students ---");
    for (const student of studentList) {
        const { id, name, department, marks } = student;
        console.log(`ID: ${id} | Name: ${name} | Dept: ${department} | Marks: ${marks}`);
    }
}

function printECEStudents(studentList) {
    console.log("\n--- ECE Department Students ---");
    for (const student of studentList) {
        const { id, name, department, marks } = student;
        if (department === "ECE") {
            console.log(`ID: ${id} | Name: ${name} | Marks: ${marks}`);
        }
    }
}

function printTopPerformers(studentList) {
    console.log("\n--- Students Scoring Above 80 ---");
    for (const student of studentList) {
        const { name, department, marks } = student;
        if (marks > 80) {
            console.log(`Name: ${name} (${department}) - Marks: ${marks}`);
        }
    }
}

function getTotalMarks(studentList) {
    let total = 0;
    for (const student of studentList) {
        const { marks } = student;
        total += marks;
    }
    return total;
}

function getAverageMarks(studentList) {
    let total = getTotalMarks(studentList);
    return total / studentList.length;
}

function getHighestMark(studentList) {
    let highest = studentList[0].marks;
    let topStudent = studentList[0].name;

    for (const student of studentList) {
        const { name, marks } = student;
        if (marks > highest) {
            highest = marks;
            topStudent = name;
        }
    }
    return { topStudent, highest };
}

function getLowestMark(studentList) {
    let lowest = studentList[0].marks;
    let lowestStudent = studentList[0].name;

    for (const student of studentList) {
        const { name, marks } = student;
        if (marks < lowest) {
            lowest = marks;
            lowestStudent = name;
        }
    }
    return { lowestStudent, lowest };
}

printAllStudents(students);
printECEStudents(students);
printTopPerformers(students);

const totalMarks = getTotalMarks(students);
const averageMarks = getAverageMarks(students);
const { topStudent, highest } = getHighestMark(students);
const { lowestStudent, lowest } = getLowestMark(students);

console.log("\n--- Academic Performance Summary ---");
console.log(`Total Marks of All Students: ${totalMarks}`);
console.log(`Average Marks: ${averageMarks.toFixed(2)}`);
console.log(`Highest Mark: ${highest} (Scored by ${topStudent})`);
console.log(`Lowest Mark: ${lowest} (Scored by ${lowestStudent})`);
