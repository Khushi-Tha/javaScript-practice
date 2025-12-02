// fuction statement question
// 1
function greet(name) {
    return `Hello, ${name}!`;
  }
  console.log(greet("khushi"));
  
  // 2
  function sum(a, b) {
    return a + b;
  }
  console.log(sum(3,6));
  
  // 3
  sayHi(); 
  function sayHi() {
    console.log("Hi!");
  }
  
  // 4
  function isEven(num) {
    return num % 2 === 0;
  }
  console.log("is even " ,isEven( 10));


  // function expression question

  // 5
const multiply = function(a, b) {
    return a * b;
  };
  console.log(multiply(3, 4)); 
  
  // 6
  const square = function(x) {
    return x * x;
  };
  console.log(square(5)); 
  
  // 7
  const add = function(a, b) {
    return a + b;
  };
  console.log(add(2, 3)); 
  // 8
  const isOdd = function(num) {
    return num % 2 !== 0;
  };
  console.log(isOdd(4)); 
  console.log(isOdd(5)); 

// Arrow function question 

  // 9
const subtract = (a, b) => a - b;
console.log(subtract(10, 3)); 

// 10
const cube = x => x ** 3;
console.log(cube(3)); 

// 11
const fullName = (firstName, lastName) => `${firstName} ${lastName}`;
console.log(fullName("Khushi", "Thakur")); 

// 12
const double = x => x * 2;
console.log(double(8)); 

// 13
const numbers = [1, 2, 3, 4, 5];
const evens = numbers.filter(n => n % 2 === 0);
console.log(evens); 

// 14
const greetUser = () => "Welcome!";
console.log(greetUser()); 

// 15
const test = () => console.log(this);
test(); 

  

