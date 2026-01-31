// SAHIL AMJAD PATHAN | I²IT Pune
// ES6+ JavaScript Practice

//-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-**-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*

// Q.(1) Object Creation & Update
/* **Task**

- Create an object named `citizen` with properties `name`, `age`, `occupation`.
- Update the `age` property to a new value and print it using **template literals**.
- Increase the `age` by 3 and print the updated value.
- Add a new property `city` to the object.
- Print all properties using a **for-in loop**.*/

//Solution code

let citizen = {
  name: 'Sahil',
  age: 19,
  occupation: 'Student',
};

// Updating property
citizen.age = 22;
console.log(`Updated age is: ${citizen.age}`);
// Output: Updated age is: 22

// Incrementing age
citizen.age += 3;
console.log(`Age after +3 is: ${citizen.age}`);
// Output: Age after +3 is: 25

// Adding new property
citizen.city = 'Pune';

// Iterating with for-in loop
for (let key in citizen) {
  console.log(`${key}: ${citizen[key]}`);
}
/* Output:
   name: Sahil
   age: 25
   occupation: Student
   city: Pune
*/

//-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-**-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*

// Q.(2) Function Conversion
/* **Task**

Convert this arrow function into a traditional function declaration, then call it and print the result using template literals.

const isOlder = (age1, age2) => age1 > age2;
*/

//Solution code

function isOlder(age1, age2) {
  return age1 > age2;
}
console.log(`Result of traditional function: ${isOlder(25, 20)}`);
// Output: Result of traditional function: true

//-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-**-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*

// Q.(3) Arrow Functions – Strings
/***Task**

- Write an arrow function that checks whether a string is empty.
- Call it with:
    - a non-empty string
    - an empty string*/

//Solution code

const isEmpty = (str) => str.length === 0;

console.log(`Is "Sahil" empty? ${isEmpty('Sahil')}`); // Output: false
console.log(`Is "" empty? ${isEmpty('')}`); // Output: true

//-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-**-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*

// Q.(4) String to Object
/* **Task**

Write an arrow function that accepts a string and returns an object with:

- length of the string
- uppercase version of the string*/

//Solution code

const strToObj = (str) => ({
  length: str.length,
  upperCase: str.toUpperCase(),
});
console.log(strToObj('i2it pune'));
// Output: { length: 9, upperCase: 'I2IT PUNE' }

//-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-**-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*

// Q.(5) Number Analysis
/***Task**

Write an arrow function that takes a number and returns an object indicating:

- whether the number is positive
- whether the number is negative

Test with both positive and negative values.*/

//Solution code

const analyzeNum = (num) => ({
  isPositive: num > 0,
  isNegative: num < 0,
});
console.log(analyzeNum(15)); // Output: { isPositive: true, isNegative: false }
console.log(analyzeNum(-10)); // Output: { isPositive: false, isNegative: true }

//-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-**-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*

// Q.(6) Rest Parameter Practice
/***Task**

Write an arrow function using **rest parameters** that logs:

- the first value
- the second value
- the remaining values as an array

Call it with at least 5 numbers */

//Solution code

const handleValues = (first, second, ...rest) => {
  console.log(`First: ${first}`);
  console.log(`Second: ${second}`);
  console.log(`Rest:`, rest);
};
handleValues(100, 200, 300, 400, 500);
/* Output:
   First: 100
   Second: 200
   Rest: [ 300, 400, 500 ]
*/

//-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-**-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*

// Q.(7) Spread Operator – Arrays (Keep Order)
/***Task**

Write an arrow function to merge two arrays using spread, keeping the order:

- first array elements first
- second array elements after */

//Solution code

const mergeOrdered1 = (arr1, arr2) => [...arr1, ...arr2];
console.log(mergeOrdered1(['Frontend', 'Backend'], ['Database', 'Cloud']));
// Output: [ 'Frontend', 'Backend', 'Database', 'Cloud' ]

//-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-**-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*

// Q.(8) Spread Operator – Arrays (Order Change)
/* **Task**

Write an arrow function that merges two arrays but places:

- second array elements before the first array*/

//Solution code

const mergeOrdered2 = (arr1, arr2) => [...arr2, ...arr1];
console.log(mergeOrdered2(['World'], ['Hello']));
// Output: [ 'Hello', 'World' ]

//-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-**-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*

// Q.(9) Spread Operator – Objects (No Mutation/Immutability)
/* **Task**

Write an arrow function that:

- takes an object
- takes a key and a value
- returns a **new object copy** with the added property
- does *not* modify the original object*/

//Solution code

const addPropImmutable = (obj, key, value) => ({
  ...obj,
  [key]: value,
});
const user = { username: 'sahil_dev' };
const updatedUser = addPropImmutable(user, 'role', 'admin');
console.log('Original:', user); // Output: { username: 'sahil_dev' }
console.log('Updated Copy:', updatedUser); // Output: { username: 'sahil_dev', role: 'admin' }

//-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-**-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*

// Q.(10) Object Destructuring (Real-World)
/* **Task**

Write an arrow function that accepts an object containing:

- fruit name
- fruit color
- availability status

Use **object destructuring** inside the function and print using **template literals**.*/

//Solution code

const logFruit = ({ name, color, isAvailable }) => {
  console.log(
    `The ${name} is ${color}. Status: ${
      isAvailable ? 'In Stock' : 'Unavailable'
    }`
  );
};
const fruitData = { name: 'Orange', color: 'Orange', isAvailable: false };
logFruit(fruitData);
// Output: The Orange is Orange. Status: Unavailable

//-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-**-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*
