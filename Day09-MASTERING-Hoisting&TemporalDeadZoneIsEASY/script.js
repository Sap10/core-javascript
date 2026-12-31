
//Hoisting: English meaning pulling something up.

console.log('name is : ', name);
var name;
name = "saptarshi";
console.log('name is : ', name);

/**
 * In the above line first console log didn't give error because of hoisting.
 */

/**
 * Let vs Var : At the time of memory creation variables which are declare with var are assigned with 'undefined', but the variables which are not assigned with var 
 * like declare with let, are not assigned with any value.
 * 
 */

/**
 * temporal dead zone : Before initialize if you try to access any variable then it give 'Reference error'.
 * 
 * 
 */

/**
 * For the functon is declearing as a expression JS engine is treated as variable. 
 */