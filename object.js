//object practice 

// 1 
let car = {
    brand: "Toyota",
    model: "Fortuner",
    price: 3500000,

    fullName() {
        return `${this.brand} ${this.model}`;
    }
};

console.log(car.fullName());

// 2

let data1 = [10, 20, 30, 40, 50];
let [a, ...remaining] = data1;

console.log(a);          
console.log(remaining);  

// 3
let data2 = [10, 20, 30, 40, 50];

data2.forEach((value, index) => {
    console.log(`Index ${index} → value ${value}`);
});


// 4
let nums = [2,4,6,8,10,12];
for (let n of nums) {
    if (n === 8) continue;  
    console.log(n);
}


// map filter 
// 5
let arr = [1, 2, 3, 4];

let con = arr.map(num => num * 2);

console.log(con);


// 6 
let names = ['Avi', 'Sameer', 'Khushi'];

let greeted = names.map(n => "Hey " + n);

console.log(greeted);

// 7
let arr1 = [10, 'hi', 20, 'world', 30];

let findStrings = arr1.filter(item => typeof item === "string");

console.log(findStrings);

// 8 
let numbers = [10,55,23,99,40,101];

let findGT50 = numbers.filter(n => n > 50);

console.log(findGT50);  

// 9 
let values = [5,5,5,5];

let sum = values.reduce((a, b) => a + b, 0);

console.log(sum);   

// 10 
let arr3 = ['j','a','v','a'];

let word = arr3.reduce((c, d) => c + d, "");

console.log(word);

// reduce
// 11
let num = [1,2,3,4,5,6];

let result = num.reduce((red, num) => {
    if (num % 2 === 0) {
        red.even += num;
    } else {
        red.odd += num;
    }
    return red;
}, { even: 0, odd: 0 });

console.log(result);

// 12 
let letters = ['a','b','a','c','b','a'];
// I am not able to understand the question


// 13 

let arr4 = [10, 20, 30];

let results = arr.map(num => num + "rs");

console.log(results);


// 14 
let name1 = ['ram','shyam','pavan','om'];

let filtered = name1.filter(name => name.length > 4);

console.log(filtered);


// 15 
let numbs = [12, 99, 45, 101, 33];

let largest = nums.reduce((max, num) => {
    return num > max ? num : max;
}, nums[0]);

console.log(largest);

// 16 
let arr5 = [3,7,2,9,1];
// I am not able to understand the question


// 17 
let salaries = [10000, 20000, 30000];
let updated = salaries.map(sal => sal + sal * 0.10);

console.log(updated);

// 18 

let colors = ["red", "blue", "green"];
let reslt = colors.reduce((p, c) => p + "-" + c);

console.log(reslt);

// 19 
let numss = [1,2,3,4,5,6];

let output = numss
    .filter(n => n % 2 === 0)   
    .map(n => n * n);        

console.log(output);

// 20
let letter = ['p','a','v','a','n'];
let nam = letter.reduce((z, x) => z + x, "");

console.log(nam);

// 21
let str = "javascript";
let vowels = "aeiou";

let count = str.split("").reduce((acc, ch) => {
    if (vowels.includes(ch)) acc++;
    return acc;
}, 0);

console.log(count);

// 22
let arr6 = ["a", "b", "c"];
let res = arr6.map((ch, i) => ch.toUpperCase() + (i + 1));

console.log(res);

// 23 
let nms = [1,2,2,3,4,4,5];
let unique = nums.filter((num, index) => nums.indexOf(num) === index);

console.log(unique);

// 24
let arr7 = [1,2,3,4];
let reversed = arr7.reduce((acc, num) => [num, ...acc], []);

console.log(reversed);









