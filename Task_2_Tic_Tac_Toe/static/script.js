const gameBoard = ["", "", "", "", "", "", "", "", ""];

const human = "X";

const computer = "O";

let gameFinished = false;

const winningPatterns = [

    [0,1,2],

    [3,4,5],

    [6,7,8],

    [0,3,6],

    [1,4,7],

    [2,5,8],

    [0,4,8],

    [2,4,6]

];

const allCells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const resetButton = document.getElementById("resetBtn");


allCells.forEach(function(cell){

    cell.addEventListener("click", function(){

        const position = Number(cell.dataset.index);

        placeSymbol(position);

    });

});


resetButton.addEventListener("click", newMatch);


function placeSymbol(position){

    if(gameFinished){

        return;

    }

    if(gameBoard[position] !== ""){

        return;

    }

    gameBoard[position] = human;

    allCells[position].textContent = human;

    if(evaluateBoard(gameBoard) === human){

        statusText.textContent = "You Won!";

        gameFinished = true;

        return;

    }

    if(isBoardFull()){

        statusText.textContent = "Match Draw";

        gameFinished = true;

        return;

    }

    statusText.textContent = "Computer Thinking...";

    setTimeout(function(){

        computerPlay();

    },300);

}
function computerPlay(){

    let bestScore = -Infinity;

    let bestPosition = -1;

    for(let i = 0; i < gameBoard.length; i++){

        if(gameBoard[i] === ""){

            gameBoard[i] = computer;

            let score = minimax(gameBoard, false);

            gameBoard[i] = "";

            if(score > bestScore){

                bestScore = score;

                bestPosition = i;

            }

        }

    }

    if(bestPosition !== -1){

        gameBoard[bestPosition] = computer;

        allCells[bestPosition].textContent = computer;

    }

    let result = evaluateBoard(gameBoard);

    if(result === computer){

        statusText.textContent = "Computer Won!";

        gameFinished = true;

        return;

    }

    if(isBoardFull()){

        statusText.textContent = "Match Draw";

        gameFinished = true;

        return;

    }

    statusText.textContent = "Your Turn";

}


function minimax(boardState, maximizing){

    let result = evaluateBoard(boardState);

    if(result === computer){

        return 10;

    }

    if(result === human){

        return -10;

    }

    if(boardState.every(cell => cell !== "")){

        return 0;

    }

    if(maximizing){

        let bestValue = -Infinity;

        for(let i = 0; i < boardState.length; i++){

            if(boardState[i] === ""){

                boardState[i] = computer;

                bestValue = Math.max(bestValue, minimax(boardState, false));

                boardState[i] = "";

            }

        }

        return bestValue;

    }

    else{

        let bestValue = Infinity;

        for(let i = 0; i < boardState.length; i++){

            if(boardState[i] === ""){

                boardState[i] = human;

                bestValue = Math.min(bestValue, minimax(boardState, true));

                boardState[i] = "";

            }

        }

        return bestValue;

    }

}


function evaluateBoard(boardState){

    for(let pattern of winningPatterns){

        let a = pattern[0];

        let b = pattern[1];

        let c = pattern[2];

        if(

            boardState[a] !== "" &&

            boardState[a] === boardState[b] &&

            boardState[b] === boardState[c]

        ){

            return boardState[a];

        }

    }

    return null;

}


function isBoardFull(){

    return gameBoard.every(cell => cell !== "");

}


function newMatch(){

    for(let i = 0; i < gameBoard.length; i++){

        gameBoard[i] = "";

        allCells[i].textContent = "";

    }

    gameFinished = false;

    statusText.textContent = "Your Turn";

}