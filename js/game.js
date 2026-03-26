// ---------- IMPORTS ---------- //
import generateFood from "./utilities.js";
import { drawSquareBoard, drawFood, drawScore } from './canvas.js';
import Snake from './snake.js';
import { createGameOverModal, showModalMessageOver, levelChoice} from './modal.js';
import { saveScore, displayBestScores } from './localStorage.js';
import { currentSpeed } from './modal.js';



//------------------------------------------------------------//
// ---------- CREATIONS DES CONSTANTES / VARIABLES --------- //
//------------------------------------------------------------//
//constante element du DOM et contexte
const gameBoard = document.getElementById("snakeBoard");
const ctx = gameBoard.getContext("2d");

//variable pour mecaniques du jeu 
const cellSize = 15;
const boardWidth = 300;
const boardHeight = 300;
let gameSpeed = currentSpeed;
let score = 0;
let snake;
let food;
let gameInterval = null;
let isGameRunning = false;

//constante : tableau des nourriture pour serpent
const candys = ["chocolat", "gingerbread", "cake", "candy"];



//------------------------------------------------------------//
// ------------------------ FONCTIONS ----------------------- //
//------------------------------------------------------------//
/** fonction qui initialiste le jeu 
 * @param {} vide - parametre vide 
 * remet a 0 le score 
 * crée un nouveau serpent 
 * affiche l'état du jeu en appelant draw()
*/
function initializeGame() {
    score = 0;
    snake = new Snake(0, 0);
    food = generateFood(candys, cellSize, boardWidth, boardHeight, snake._segments);
    
    draw();
}



/** fonction qui démarre le jeu 
 * @param {} vide - parametre vide 
 * initialise la partie si elle n'est pas en cours 
 * initialise les intervalles de la boucle de jeu 
 * configuer gestion des touches (detecte) avec changeDirection()
*/ 
function startGame() {
    if(isGameRunning === true ){
        return;
    }
    
    initializeGame();
    isGameRunning = true;
    
    clearInterval(gameInterval);
    gameInterval = setInterval(gameLoop, currentSpeed);
    
    changeDirection();
}




/** fonction qui redemarre le jeu 
 * @param {} vide - parametre vide 
 * arrete la partie en cours 
 * supprimer la boucle d'intervalle en cours
 * reinitialise le jeu 
 * reintialise bouton jouer pour qu'on puisse re cliquer dessus
*/
function restartGame() {
    isGameRunning = false;

    clearInterval(gameInterval);
    gameInterval = null;
    
    initializeGame();
    
    const btnStartingGame = document.getElementById("starting");
    btnStartingGame.disabled = false;
}





/** fonction qui permet de changer la direction du serpent en fonction des touches
 * @param {} vide - parametre vide 
 * ecoute les evenements pour modifier la direction du serpent
*/
function changeDirection() {
    document.addEventListener("keydown", (e) => {
        switch (e.key) {
            case "ArrowRight":
                snake.changeDirection(cellSize, 0, score);
                break;

            case "ArrowLeft":
                snake.changeDirection(-cellSize, 0, score);
                break;

            case "ArrowUp":
                snake.changeDirection(0, -cellSize, score);
                break;

            case "ArrowDown":
                snake.changeDirection(0, cellSize, score);
                break;
        }
    });
}




/** fonction qui est la boucle principale du jeu 
 * @param {} vide - parametre vide 
 * gere le deplacement du serpent
 * gere la collision avec la nourriture 
 * accelere le serpent de 10 vitesse toutes les 5 nourritures 
 * gere la collision avec les murs
 * affiche l etat de jeu 
*/
function gameLoop() {
    snake.move();

    if (snake._segments[0].x === food.foodX && snake._segments[0].y === food.foodY) {
        snake.maintainSize(true);
        score++;
        food = generateFood(candys, cellSize, boardWidth, boardHeight, snake._segments);
        
        //accelere vitesse (reduit intervalle) de 15 ms toutes les 5 nourritures mangés
        if(score % 5 === 0) {
            gameSpeed = Math.max(30, gameSpeed - 15); //methode permet de pas descendre en dessous de 30ms 
            
            clearInterval(gameInterval);
            gameInterval = setInterval(gameLoop, gameSpeed);
        }
        
        
        draw();
        return; 
    }
    

    if (snake.checkCollision(boardWidth, boardHeight)) {
        gameOver(score);
        return;
    }
    
    draw();
}





/** fonction qui dessine l etat actuel du jeu 
 * @param {} vide - parametre vide 
 * dessiner le plateau 
 * dessiner la nourriture 
 * dessiner le serpent 
 * dessiner le score
*/
function draw() {
    drawSquareBoard();
    
    drawFood(food.foodX, food.foodY, food.candyChristmasName, food.cellSize);
    
    snake.draw(ctx, cellSize);
    
    drawScore(score);
}






/** fonction qui termine le jeu et affiche le score 
 * @param {} vide - parametre vide 
 * arrete la partie en cours 
 * supprime l intervalle de la boucle
 * affiche le modal de fin 
*/ 
function gameOver(scoreFinal) {
    isGameRunning = false;
    clearInterval(gameInterval);
    gameInterval = null;
    
    const username = prompt("Entrez un pseudo : ");
    if(username !== null) {
        saveScore(username, scoreFinal);
    }
    displayBestScores();
    
    showModalMessageOver(scoreFinal);
    
    const btnRestart = document.getElementById("restarting");
    btnRestart.style.display = "inline-block";
}


//------------------------------------------------// 
// ------------------- EXPORT -------------------- //
//------------------------------------------------//
export { initializeGame, startGame, restartGame, createGameOverModal, showModalMessageOver, changeDirection, gameLoop, draw, gameOver };
