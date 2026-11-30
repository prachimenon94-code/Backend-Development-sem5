// Experiment 07 & 08 (Part A): ES6 Features Demonstration (Node.js runnable)

// 1. let & const (block scope)
const courseName = 'Backend Development';
let moduleCount = 8;
moduleCount += 1;
console.log('1. let/const:', courseName, '| Modules:', moduleCount);

// 2. Arrow Functions
const add = (a, b) => a + b;
const square = (x) => x * x;
console.log('2. Arrow functions:', add(3, 4), square(5));

// 3. Template Literals
const studentName = 'Ayush';
console.log(`3. Template literal: Hello, ${studentName}! Welcome to ${courseName}.`);

// 4. Destructuring
const colors = ['red', 'green', 'blue'];
const [primary, , tertiary] = colors;
const person = { name: 'Bob', age: 21, city: 'Dehradun' };
const { name: fullName, country = 'India' } = person;
console.log('4. Destructuring:', primary, tertiary, fullName, country);

// 5. Spread and Rest Operators
const combined = [...[1, 2, 3], ...[4, 5, 6]];
const sum = (...nums) => nums.reduce((acc, n) => acc + n, 0);
console.log('5. Spread & Rest:', combined, '| sum =', sum(10, 20, 30));

// 6. Default Parameters
function greet(user = 'Guest', greeting = 'Hello') {
  return `${greeting}, ${user}!`;
}
console.log('6. Default params:', greet(), '|', greet('Ayush', 'Hi'));

// 7. Classes & Inheritance
class Animal {
  constructor(name, sound) {
    this.name = name;
    this.sound = sound;
  }
  speak() {
    return `${this.name} says ${this.sound}`;
  }
}

class Dog extends Animal {
  constructor(name) {
    super(name, 'Woof');
  }
}

const dog = new Dog('Rex');
console.log('7. Class inheritance:', dog.speak());

// 8. Enhanced Object Literals
const key = 'semester';
const profile = {
  studentName,
  [key]: 5,
  describe() {
    return `${this.studentName} - Sem ${this.semester}`;
  }
};
console.log('8. Enhanced object literal:', profile.describe());

// 9. Promises & Async/Await
const fetchData = () =>
  new Promise((resolve) => {
    setTimeout(() => resolve('Async data loaded via Promise'), 50);
  });

async function runAsyncDemo() {
  const result = await fetchData();
  console.log('9. Async/Await:', result);
}

runAsyncDemo();
