//---------------------------------------------------------
//------------------------- IMPORT ------------------------
//---------------------------------------------------------
import generateFood from './utilities.js';





//---------------------------------------------------------
//------------------------- INITIALISATION VARIABLES ------
//---------------------------------------------------------
const gameBoard = document.getElementById("snakeBoard");
const ctx = gameBoard.getContext("2d");


const candysImg = {
    chocolat: document.createElement("img"), 
    gingerbread: document.createElement("img"),
    cake: document.createElement("img"),
    candy: document.createElement("img")
};


candysImg.chocolat.src = "./img/chocolat.png";
candysImg.gingerbread.src = "./img/painepice.png";
candysImg.cake.src = "./img/gateau.png";
candysImg.candy.src = "./img/bonbon.png";

let selectedCandyImg;





//---------------------------------------------------------
//----------------------- FONCTIONS -----------------------
//---------------------------------------------------------
/** fonction qui dessine le plateau de jeu 
 * @param {number} tileSize - taille d'une case du plateau 15x15
 * @param {number} canvasWidth - largeur du canvas 
 * @param {number} canvasHeight - hauteur du canvas 
*/
function drawSquareBoard(cellSize, canvasWidth, canvasHeight) {
    ctx.fillStyle = "#477D53";
    ctx.fillRect(0,0,gameBoard.width,gameBoard.height);
}




/** fonction qui dessine la nourriture sur le plateau 
 * @param {number} foodX - position X de la nourriture  
 * @param {number} foodY - position Y de la nourriture 
 * @param {string} candyChristmasName - type de nourriture choisie
 * @param {number} cellSize - taille d'une tuile
 * selectionne l'image correspondant au type de nourriture choisie 
 * dessine la nourriture 
*/
function drawFood(foodX, foodY, candyChristmasName,cellSize){
    switch(candyChristmasName){
        case "chocolat":
            selectedCandyImg = candysImg.chocolat;
            break;
        case "gingerbread":
            selectedCandyImg = candysImg.gingerbread;
            break;
        case "cake":
            selectedCandyImg = candysImg.cake;
            break;
        case "candy":
            selectedCandyImg = candysImg.candy;
            break;
        default: 
            return;
    }
    
    ctx.drawImage(selectedCandyImg, foodX, foodY, cellSize, cellSize);
}





/** fonction qui affiche le score du joueur en haut a gauche
 * @param {number} score - score actuel du joueur 
*/
function drawScore(score) {
    ctx.fillStyle = "black";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = "20px Arial";
    ctx.fillText(`Score : ${score}`, 10, 10, 100);
}





//---------------------------------------------------------
//----------------------- EXPORTS -----------------------
//---------------------------------------------------------
export {drawSquareBoard, drawFood, drawScore};