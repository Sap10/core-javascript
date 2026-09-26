/**
 * Types of scopes in javascrit:-
 * 
 * #1. Global Scope
 * #2. Function Scope
 * #3. Block Scope
 * #4. module Scopes
 */

//#1. Global scope : Variable declare outside of the function or any block scope are in the global scope.

/**
 * If we declare a variable with 'var' , then this variable is added as a property of window object but in the case of const and let it's not the case.
 */

//#2. Function scope : Variables are declared within any function, are accessable within that function.

/**
 * If we declare a variable within the function scope of 'var', 'let' and 'const' keyword then we can't access those variable outside of function if we try to access them 
 * this will give us reference error! It's lifetime is limited within that function.
 */

//#3. Block Scope : Variable declare inside of the block, unable to access it outside of the block.\


/**
 * Scope chain : When javascript access a variable you have declare how the value of the variable will resolve or, how the variable will access is depending on the javascript 
 * mechanism applies is called scope chain.  
 * 
 * When javascript first search it search it's nearby scope ; if it's dosen't found then it go one level up. If it's not found there then it's go another level up. It's 
 * go upto global scope. If it's dosen't found there it give error.
 * 
 */

/**
 * variable shadowing : When a variable has same name in outer scope and inner scope, then the variable of inner scope hide it's outer scope value. It's called variable
 * shadowing. 
 */