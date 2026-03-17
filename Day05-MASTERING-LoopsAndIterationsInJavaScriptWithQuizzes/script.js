/**
 * for loop => When you know the number of iteration.
 * while loop ==> when you don't know how many time you have to iterate.
 * do while loop ==> Atlist once you need you iterate, whatever the condition and you don't know how many time you need to iterate.
 */

/**
 * for(initialization; condition; update)
 * 
 * 
 * initialization
 * while(condition){
 *  update
 * }
 * 
 * 
 * initialization
 * do{
 *  update / task
 * }while(condition)
 * 
 */


/**
 * 
 *  break;
 * 
 *  continue;
 * 
 */

/**
 * Multiple counter in single for loop
 */

for(let i=1, j=10; i <= 10, j >= 1; i++, j--){
    console.log(i,j);
}

/**
 * 
 * *
 * * *
 * * * *
 * * * * *
 * * * * * *
 */

for(let i = 0; i < 6; i++){
    let star = "";
    for(let j = 0; j <= i; j++){
        star += "*";
    }
    console.log(star);
}

//Infinite loop condition

for (; ;) {
    console.log("test");
}

while (true) {
    console.log("test2");
}

do{
    console.log("test3");
}while(true)