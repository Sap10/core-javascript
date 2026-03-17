/**
 * Make a game that:-
 * 
 * Rock can break the scissor.
 * A paper can wrap the rock.
 * A scissor can cut the paper.
 */

/**
 * Assumption:-
 * 
 * #1. We may need to allow user to prompt.
 * #2. We need to choice computer randomly.
 * #3. We need to compare user input and computer choice.
 * #4. We need to annoce the winner.
 * #5. After winner anocement we need to ask user to play again.
 */

function rockPaperScissorsGame(){
    const userChoicePrompt = prompt("Enter rock paper and scissor");
    let userChoice = userChoicePrompt.toLowerCase();

    let computerChoice;
    const randomNumber = Math.floor(Math.random() * 3) + 1;

    if (randomNumber === 1){
        computerChoice = "rock";
    } else if (randomNumber === 2){
        computerChoice = "paper";
    } else{
        computerChoice = "scissor";
    }

    console.log("User choice", userChoice);
    console.log("computer choice", computerChoice);

    if((userChoice === 'rock' && computerChoice === 'scissor') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissor' && computerChoice === 'paper') ){
            alert('user win');
        }else if(
        (userChoice === 'scissor' && computerChoice === 'rock') ||
        (userChoice === 'rock' && computerChoice === 'paper') ||
        (userChoice === 'paper' && computerChoice === 'scissor') 
        ){
            alert('admin win');
    } else if (userChoice === computerChoice){
        alert('user and computer have same choice');
        }else{
            alert('invalid input');
        }

    letsPlayAgain();

}


function letsPlayAgain(){
    let playAgain = prompt('Do you want to play again?');

    playAgain = playAgain ? playAgain.toLowerCase() : "no";

    if (playAgain === 'yes') {
        rockPaperScissorsGame();
    }else{
        console.log('Thanks for playig see you next time');
    }
}


rockPaperScissorsGame();