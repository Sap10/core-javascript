/**
 * 
 *  - What is Function
 - Define a Function
 - Invoking a Function
 - Function as Expression
 - Parameter and Argument
 - The return statement
 - Default Parameters
 - Rest parameter
 - Nested Functions
 - Callback Function
 - Pure Function
 - Higher Order Function
 - Arrow Function
 - IIFE
 - Call Stack
 - Recursion

 */

 /**
  * What is function?
  * 
  * --> a reusable block of code designed to perform a specific task.
  */

 /**
  * Defining function
  */

 function printThis(){
    console.log("print....");
 }

 /**
  * Invoking a Function
  */
printThis();

/**
 * Function as expression
 */

let testPrint = function(){
    console.log("testPrint");
}

console.log(testPrint);
testPrint();

/**
 * Parameter and Argument
 * The return statement
 */

function add(a, b){
    return a + b;
}

console.log(add(2, 4));

/**
 * default parameter
 */

function calc(a, b = 2){
    return a * b;
}

console.log(calc(5));

/**
 * Rest parameter
 */

function addition(...arg){
    let calc = 0;
    for(let i = 0; i < arg.length; i++){
        calc += arg[i];
    }
    return calc;
}

console.log(addition(1,2,3));

//Rest parameter must be last parameter

/**
 * Nested Functions
 */

//Outer function & Inner function

function outer(){
    console.log("outer");

    return function inner(){
        console.log("inner");
    }
    //We can't call inner function outside of outer function 
    
    //inner();
}

let retFunc = outer();

retFunc();

/**
 * Callback function : When a function can take it's argument as function is call callback function.
 */

function foo(func){
    console.log('foo');
    func();
}

foo(function buzz(){
    console.log('buzz');
});


/**
 * Pure function : retures and provide same input to same output.
 */

function greet1(name){
    return 'hello ' + name;
}

console.log(greet1("Saptarshi"));

let greetWord = "hello";

function greet2(name){
    return greetWord + " " + name;
}

console.log(greet2("Saptarshi"));

greetWord = "hola";

console.log(greet2("Ram"));

/**
 * Higher Order Function
 * 
 * Higher order function is a function that can take a function as a argument or it can return a function.
 * 
 */

function getCamera(camera){
    camera();
}

getCamera(function(){
    console.log("sony");
});

function returnFunc(){
    return function(){
        console.log("Hello!");
    }
}

returnFunc()();

/**
 * Arrow function
 */

let greetMe = () => console.log("Hello world!!!");

greetMe();

/**
 * IIFE
 */

(function(count){
    console.log("IIFE", count);
})(1);

/**
 * Call stack
 */

//When function execution in javascript is maintain a data structure to track execution of function. Data structure is stack structure. Once the execution is over it will be taken
//out of the stack. 


/**
 * Recursion : Calling the same function inside the function.
 */

function fooo(count){
    console.log('foooooooooo');
    if(count == 0) {
        return;
    }
    fooo(count - 1);
}

fooo(5);