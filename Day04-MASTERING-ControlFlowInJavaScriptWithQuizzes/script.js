/**
 * Control flow : Javascript execute line by line (top to bottom) so code flow line by line, we uses some syntax to control it's flow. 
 *          if-else, else if
 */


/**
 *  switch(condition){
 *      case 1: console.log("test1"); break;
 *      case 2: console.log("test2"); break;
 *      default:
 *          console.log("nothing is matched");
 * }
 */

let day = 4;

switch(day){
    case 1:
        console.log('Day 1');
        break;
    case 2:
        console.log('Day 2');
        break;
    case 3:
        console.log('Day 3');
        break;
    case 4:
        console.log('Day 4');
        break;
    case 5:
        console.log('Day 5');
        break;
    case 6:
        console.log('Day 6');
        break;
    case 7:
        console.log('Day 7');
        break;
    case 8:
        console.log('Day 8');
        break;
    default:
        console.log('unable to complete within day 8');
}