/**
 * Execution context & call stack (How JavaScript runs your code!)
 */


/**
 * Lexically environment  : Where your code is physically placed or physically sitting so that javascript as a language can look into the lexically placement of the 
 * code pices and make sure it adhere the grammer your language so finally it passes to and execute your code.
 */


//Execution context : Give the information your code is currently running and everything sorrunding to that helps to execute the code.

/**========================Creation Phase===================================
 * #1. When JavaScript code first run it creates global execution context. In global execution context window object and this keyword is created, this phase is called 
 * that creation phase. 
 * 
 * window === this //true  (It referencing same memory location)
 * 
 * #2. Let say it execute the following code :-
 * 
 * var name = 'Tom';
 * 
 * function sayName(){
 *      console.log(this.name);
 * }
 * 
 * #3. It allocates memory for variable name and function sayName.
 * 
 * #4. name will be initialized by undefined, the function body directly placed in memory.
 * 
 * 
 * ================================================Execution phase=======================
 * 
 * #1. In execution phase it will assign the value "Tom" to the variable name.
 * 
 * #2. If any function is called then in this phase function execution context is created. If no function is called or invoked then no function execution context is 
 * created. In like GEC, same thing occure in FEC.
 * 
 */

var name = "Tom";

function sayName(){
    console.log(name);
}

sayName();

/**
 *  --GEC
 *      *Creation Phase
 *          -name = undefined;
 *          -sayName = function sayName(){
 *                           console.log(name);
 *                   }
 * 
 *      *Execution Phase
 *          -name = "Tom";
 *          --FEC 
 *              *Creation Phase
 *              *Execution Phase 
 *                  --FEC (for log from console)
 *                      *creation phase
 *                      *execution phase
 */

//*Execution context phases are managed by the call stack.

//**Stack and Heap both memory is used for variable creation, management of the function. LIFO data structure is used for this stack.

/**
 * Premetive data store into stack, Non premptive data store into heap.
 * 
 * Function , object and array are non premetive data so it is stored into heap (in a memory location).
 */