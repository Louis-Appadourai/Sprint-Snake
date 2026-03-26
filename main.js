//-----------------------------------------------------------
//---------------- IMPORTS 
//-----------------------------------------------------------
import {drawSquareBoard, drawScore} from './js/canvas.js';
import { initializeGame, startGame, restartGame } from './js/game.js';
import {saveScore, displayBestScores } from './js/localStorage.js';
import { createGameOverModal, showModalMessageOver, levelChoice} from './js/modal.js';

//-----------------------------------------------------------
//---------------- INITIALISATION VARIABLES 
//-----------------------------------------------------------
const btnStartingGame = document.getElementById("starting");
const btnRestart = document.getElementById("restarting");


//-----------------------------------------------------------
//---------------- PROGRAMME PRINCIPAL 
//-----------------------------------------------------------
drawSquareBoard();

//--------- ECOUTEURS EVENEMENTS - DETECTION LES ACTIONS DES USER 
//CHARGEMENT DE LA PAGE 
window.addEventListener("DOMContentLoaded", () => {
    levelChoice();
    displayBestScores();
})


document.addEventListener("keydown", (e) => {
    const keys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
    
    if(keys.includes(e.key)) {
        e.preventDefault();
    }
});


//BOUTON JOUER
btnStartingGame.addEventListener("click", () => {
    btnStartingGame.disabled = true;
    
    createGameOverModal();
    initializeGame();
    startGame();
})


//BOUTON REJOUER
btnRestart.addEventListener("click", () => {
    restartGame();
})

