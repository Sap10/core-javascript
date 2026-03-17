/**
 *  Operator : Some symbol we use to carry out an operation. e.g. +,-,*, /
 * 
 * 
 *  Operands : The value which we use operator. x + y = x, y are operands. 
 * 
 * 
 *  Expression : x = 2;
 * 
 * 
 */

/**
 * Operators :-
 * 
 * #1. Arithmatic : +, - , *, /, **
 * #2. Assignment : =
 * #3. Comparison: >, <, >= , <=
 * #4. Relational : == , ===
 * #5. Logical : &&, ||
 * #6. Bitwise
 * #7. Conditional
 * 
 * 
 *  Grouping : 
 * 
 * 
 *  typeOf 
 * 
 * 
 *  instanceOf
 * 
 */

/**
 * Arithmetic
 */

let a = 2;
let b = 1;
let result = a + b;
console.log(result); 

let fName = 'Saptarshi';
let lName = 'Tah';
console.log(fName + " " + lName);

/**
 * count++; //it will return the value first then increment. (post increment)
 * 
let i = 5;
let a = i++;

console.log(i); // 6
console.log(a); // 5
 * 
 * ++count; //it will increment it then return . (pre increment)
 * 
 * 
 *  * let i = 5;
let a = ++i;

console.log(i); // 6
console.log(a); // 6
 * 
 */


/**
 * Assignment
 */

let x = 10;

x += 5;

x -= 3;

/**
 * Comparison
 */

if (x > a) console.log("test");
console.log(0 == false);
console.log(null === null);
console.log(undefined === undefined);

let obj1 = {name:"Sap"};
let obj2 = {name:"Sap"};

console.log(obj1 === obj2);
console.log(obj1 !== obj2);

/**
 * Logical
 */

console.log("cow" && "horse"); //horse  **If the first one is not converted to false then the output will be the second, or if the first one is able to converted to false then it will be false

console.log(true || false); //true   **

console.log("cow" || "horse"); //cow  **If the first one is not converted to false then the output will be the first one


console.log(!false);

//op1 ?? op2 ==> we use ?? parameter whether 1st is null or undefined then it goes for second

let a1 = null ?? 1; //we get the value 1

let a2 = false ?? 1; //we get the value false

let a3 = 0 ?? 1; //we get the value 0

console.log(a1, a2, a3);


let age = 18;

let status = age >= 18 ? "eligible to vote" : "not eligible to vote";

console.log(status);

/**
 * Bitwise operATOR
 */

//10 in decimal
//10 in 32 bit represention of 0 and 1

// & | ^ ~ << >>

/**
 * 15 | 9 
 * 
 *  15 / 2 = 7 (1)
 *  7 / 2 = 3 (1)
 *  3 / 2 = 1 (1)
 * 
 *  15 ==> 1111
 * 
 *  9 / 2 = 4 (1)
 *  4 / 2 = 2 (0)
 *  2 / 2 = 1 (0)
 * 
 *  9 ==> 1001
 * 
 *  1111 | 1001 ==> 1111
 * 
 *  1 * (2 ** 0) + 1 * (2 ** 1) + 1 * (2**2) + 1 * (2 ** 3) = 1 + 2 + 4 + 8 = 15 
 * 
 */

/**
 *  9 << 2 ==> 1001 << 2 ==> 100100
 */

/**
 * Operator write within parenthasis ()
 */

/**
 * typeof operator return string which is the data type of variable.
 */

console.log(typeof false);

console.log(typeof null);

/**
 * instanceof
 */