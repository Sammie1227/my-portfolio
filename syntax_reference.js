/**
 * JAVASCRIPT SYNTAX REFERENCE FOR GDScript DEVELOPERS
 */

// 1. VARIABLES & DATA TYPES
const constantValue = "I cannot be changed"; // Like 'const' in GDScript
let variableValue = 10;                     // Like 'var' in GDScript
var oldStyle = "Avoid using var";           // Legacy scoping, use 'let' instead

// Primitives
let string = "Hello";        // String
let number = 42.5;           // Number (JS doesn't distinguish between int and float)
let bool = true;             // Boolean
let nothing = null;          // Null (Intentional absence)
let notDefined = undefined;  // Undefined (Variable declared but not assigned)

// Reference Types
let array = [1, 2, 3];       // Array (Zero-indexed)
let object = {               // Object (Like Dictionary in GDScript)
    key: "value",
    power: 9000
};

// 2. MATH OPERATIONS
let add = 5 + 2;             // 7
let sub = 5 - 2;             // 3
let mul = 5 * 2;             // 10
let div = 5 / 2;             // 2.5
let mod = 5 % 2;             // 1 (Remainder)
let exp = 5 ** 2;            // 25 (Exponentiation)

// Built-in Math Object
let pi = Math.PI;
let rounded = Math.round(4.7);    // 5
let floored = Math.floor(4.7);    // 4
let absolute = Math.abs(-10);     // 10
let random = Math.random();       // Float between 0 and 1

// 3. CONDITIONALS (IF / ELSE)
if (variableValue > 20) {
    console.log("Greater than 20");
} else if (variableValue === 10) { // === checks value AND type
    console.log("Exactly 10");
} else {
    console.log("Something else");
}

// Ternary Operator (Short-hand if)
let status = (variableValue >= 10) ? "High" : "Low";

// Switch Statement
let fruit = "Apple";
switch (fruit) {
    case "Apple":
        console.log("It's an apple");
        break;
    default:
        console.log("Unknown fruit");
}

// 4. LOOPS

// Standard for loop
for (let i = 0; i < 5; i++) {
    console.log("Index: " + i);
}

// While loop
let counter = 0;
while (counter < 3) {
    console.log("Counter: " + counter);
    counter++;
}

// Iterating Arrays (for...of)
let colors = ["red", "green", "blue"];
for (let color of colors) {
    console.log(color);
}

// Iterating Objects (Dictionaries)
const stats = { hp: 100, mp: 50 };

// Option A: for...in (Iterates keys)
for (let key in stats) {
    console.log(`${key}: ${stats[key]}`);
}

// Option B: Object.entries (Modern way to get both key and value)
for (let [key, value] of Object.entries(stats)) {
    console.log(key, value);
}

// 5. FUNCTIONS

// Function Declaration
// Best for: General purpose logic. Can be called before it's defined (Hoisted).
function greet(name) {
    return "Hello, " + name + "!";
}

// Function Expression
// Best for: When you want to treat a function like a variable. Not hoisted.
const addNumbers = function(a, b) {
    return a + b;
};

// Arrow Functions (Modern & Concise)
// Best for: Callbacks and keeping the 'this' context from the parent scope.
const multiply = (a, b) => a * b;

// Example of a function with default parameters
const power = (base, exponent = 2) => base ** exponent;

// 6. CONSOLE LOGGING (Like print() in GDScript)
console.log("Basic log");
console.warn("This is a warning");
console.error("This is an error");
console.table(array); // Useful for debugging arrays/objects

// 7. STRING INTERPOLATION (Template Literals)
let name = "Samuel";
let greeting = `Hello ${name}, your score is ${variableValue}`; // Note the backticks ``

// 8. DATA TYPE CHECKING
console.log(typeof "text");    // "string"
console.log(typeof 123);       // "number"
console.log(Array.isArray(array)); // true

// 9. ARRAY TO STRING (.join)
const words = ["Game", "Dev"];
console.log(words.join(" "));  // "Game Dev"
console.log(words.join(""));   // "GameDev" (Used for HTML injection)
console.log(words.join("-"));  // "Game-Dev"

console.log(greet("Developer"));
