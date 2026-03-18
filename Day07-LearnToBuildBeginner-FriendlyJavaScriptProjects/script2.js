/**
 * Let us play a number guessing game.
 * 
 * You will ask user for a number between 1 to 10. Once user will enter a number, you will tell user if the entered number is lower or higher. With this information, user 
 * will change the number and finally guess the right number. You also need to show the number of attempts made by the users to rich this right guess.
 * 
 */

/**
 * Assumption :
 * 
 *  -We will ask user to prompt.
 *  -Computer will guess a number.
 *  -Will compare the user input to computer guess.
 *  -show user whether the number is greater or lower.
 *  -Ask user again for the prompt until the user give correct computer guess number.
 *  -After user guess right we need to show the user number of attempts made by the user.
 */

let count = 0;
let computerGeneratedNumb = computerGeneratedNumber();

/**
 * Ask user for a prompt
 * 
 * @param {string} promptBoxText - Prompt box text
 * @returns {(number | undefined | string)} - 
 */
function askForNumber(promptText){
    if(typeof promptText !== 'string'){
        console.error('argument should be string');
        return; 
    } 
    let askNumb = Number(prompt(promptText));
    askNumb = typeof askNumb === 'number' ? askNumb : 'not a number'
    if (typeof askNumb === 'number' && askNumb > 10) {
        console.error('number should be between 1 to 10');
        return;
    }
    return askNumb;
}

/**
 * Computer genearted number
 * @returns {number}
 */
function computerGeneratedNumber(){
    return Math.ceil((Math.random() * 10));
}

/**
 * @returns {undefined}
 */
function numberComparison(){
    let userPrompt = askForNumber("Please enter a number between 1 to 10");
    if(userPrompt === 0) {
        alert('Please enter a number between 1 to 10!');
        return;
    }
    userPrompt = Number(userPrompt);
    console.log(userPrompt, computerGeneratedNumb);
    if (typeof userPrompt !== 'number' || userPrompt === ""){
        alert('User input should be a number, or something went wrong!');
        return;
    }

    if (userPrompt > computerGeneratedNumb){
        alert('user prompt is greater than computer prompt');
        count++;
        numberComparison();
    } else if (userPrompt < computerGeneratedNumb){
        alert('user prompt is less than computer prompt');
        count++;
        numberComparison();
    } else if (userPrompt === computerGeneratedNumb){
        alert('correct number');
        count++;
        alert(`total attempt : ${count}`);
        count = 0;
        return;
    }
}

numberComparison();