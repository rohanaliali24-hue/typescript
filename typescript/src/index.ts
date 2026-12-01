
// // Variables

// const studentAge: number = 78;
// const campus: string = 'gulshan';
// const isActive: boolean = true;

// function greetUser(message: any): void {
//     console.log(message);
// }

// console.log(studentAge, campus, isActive);
// greetUser(234245234434);


// // Arrays

// const rollNumbers: number[] = [13, 2345, 53, 53];

// rollNumbers.forEach((rollNumber) => {
//     console.log(rollNumber.toFixed());
// });


// // Tuples

// let user: [number, string] = [12, 'gulshan'];

// // Cannot add directly third element
// // user[2] = 324;

// // Can add third value using push
// user.push(5457);

// console.log(user);


// // Enums

// enum Priority {
//     High = 'high',
//     Medium = 'medium',
//     Low = 'low',
// }

// const priority: Priority = Priority.Low;
// console.log(priority);


// // Functions

// const calculateTax = (income: number, taxYear: number = 2025): number => {
//     if (taxYear < 2022) {
//         return income * 2.2;
//     }

//     return income * 1.5;
// };

// console.log(calculateTax(1000));


// // Objects

// const employee: {
//     id: number;
//     name: string;
// } = {
//     id: 1234,
//     name: 'muzammil'
// };

// console.log(employee);


// // Optional Property

// const employee2: {
//     id: number;
//     name?: string;
// } = {
//     id: 1234,
// };

// console.log(employee2);


// // Readonly Property

// const employee3: {
//     readonly id: number;
//     name?: string;
// } = {
//     id: 1234,
// };

// console.log(employee3);

// // Readonly property cannot be changed
// // employee3.id = 4564;


// // Methods in TypeScript

// const employee4: {
//     readonly id: number;
//     name?: string;
//     retire: (date: Date) => void;
// } = {
//     id: 87234,

//     retire: (date: Date) => {
//         console.log(date);
//     }
// };

// employee4.retire(new Date());


// // Type Aliases

// type Employee = {
//     readonly id: number;
//     name?: string;
//     retire: (date: Date) => void;
// };

// const employee5: Employee = {
//     id: 87234,

//     retire: (date: Date) => {
//         console.log(date);
//     }
// };

// console.log(employee5);
// employee5.retire(new Date());


// // Union in TypeScript

// const kgToLbs = (weight: number | string): number => {
//     if (typeof weight === 'number') {
//         return weight * 2.2;
//     }

//     return parseInt(weight) * 2.2;
// };

// console.log(kgToLbs(45));
// console.log(kgToLbs('45'));


// // Intersection in TypeScript

// type Dragable = {
//     drag: () => void;
// };

// type Resizable = {
//     resize: () => void;
// };

// type UIWidget = Dragable & Resizable;

// let textBox: UIWidget = {
//     drag: () => {
//         console.log('Dragging...');
//     },

//     resize: () => {
//         console.log('Resizing...');
//     }
// };

// textBox.drag();
// textBox.resize();


// // Literal Types

// type Cities = 'Karachi' | 'Lahore';
// type Quantity = 50 | 100;
// type Metric = 'cm' | 'inch';

// const city: Cities = 'Karachi';
// const quantity: Quantity = 100;
// const distance: Metric = 'inch';

// console.log(city, quantity, distance);










// Personal Expense Tracker - Mini Project in TS


// TASK 1: Create Enum of Categories

enum Categories {
    Food = "Food",
    Transport = "Transport",
    Bills = "Bills",
    Entertainment = "Entertainment"
}


// Define Type Alias Expense

type Expense = {
    id: number;
    title: string;
    amount: number;
    category: Categories;
    notes: string;
};


// TASK 2: Create Array of 5 Sample Expenses

const expenses: Expense[] = [
    {
        id: 1,
        title: "Biryani",
        amount: 450,
        category: Categories.Food,
        notes: "Lunch"
    },
    {
        id: 2,
        title: "Bus Fare",
        amount: 100,
        category: Categories.Transport,
        notes: "Travel to college"
    },
    {
        id: 3,
        title: "Electric Bill",
        amount: 2500,
        category: Categories.Bills,
        notes: "Monthly electricity bill"
    },
    {
        id: 4,
        title: "Movie Ticket",
        amount: 800,
        category: Categories.Entertainment,
        notes: "Weekend movie"
    },
    {
        id: 5,
        title: "Burger",
        amount: 350,
        category: Categories.Food,
        notes: "Dinner"
    }
];


// Function: addExpense

function addExpense(
    prevExpense: Expense[],
    newExpense: Expense
): Expense[] {

    return [...prevExpense, newExpense];

}


// Add New Expense

const newExpense: Expense = {
    id: 6,
    title: "Tea",
    amount: 150,
    category: Categories.Food,
    notes: "Evening tea"
};


// Function Call

const updatedExpenses = addExpense(expenses, newExpense);


// Display Results

console.log("Previous Expenses:", expenses);

console.log("Updated Expenses:", updatedExpenses);


