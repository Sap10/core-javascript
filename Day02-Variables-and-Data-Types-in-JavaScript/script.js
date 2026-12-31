console.log("day 2");

//Variables : Variables are used to store data in JavaScript.

/**
 * We use let, const and var 'specifier' to declare a variable in JavaScript
 */

let fruit = 'mango';
fruit = 'kiwi';
let vegitables = 'carrot';
fruit = vegitables; //passed by values, as both values are string and string is premptive so this is 'passed by value' which can happen premptive type of data type

console.log(fruit);

/**
 * Variable rules
 * 
 * #1. variable name must have digites and letter.
 * #2. The name can have $ and _
 * #3. The first character must not be a digit.
 * #4. No Reserve keyword.
 * 
 * 
 */

/**
 * var : function scoped, can be redeclared (Not recomonded)
 * 
 * let : block scoped, can be reassigned
 * 
 * const : blocked-scoped , **cannot be reassigned** 
 * 
 * 
 */

/**
 * Primitive data types
 * #1. String ==> Text values
 * #2. Number ==> Numaric values
 * #3. Boolean ==> True / False
 * #4. Undefined ==> a variable is declared but not assigned. e.g. let x;
 * #5. Null ==> represent nothing , e.g. let x = null; 
 * #6. BigInt ==> Large Number BigInt(12345678901234567890)
 * #7. Symbol ==> Unique Identifier ==> Symbol("id")
 * 
 * Non primitive (reference) data types
 * #1. Object ==> collection of key value pair
 * #2. Array ==> ordered list of values
 * #3. Function ==> code that can execute.
 * 
 * 
 * **Primitive values storing the variable in stack and non primitive values storing the variable in heap.**
 * 
 */


/**
 * JS engine done the following thing to javaScript code,
 * #1. Tokenizing
 * #2. Parsing : AST (Abstract Syntax tree)
 * #3. Interpriting
 * 
 * 
 * 
 * 
 * source code --tokenized--> Tokens --parsing--> AST --code generation--> Machine code 
 * 
 */