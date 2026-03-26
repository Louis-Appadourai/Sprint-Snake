//----------------- FONCTIONS UTILITAIRES : GESTION NOURRITURE / SCORES
/** fonction qui genere la nourriture aleatoirement sur le plateau 
 * @param {array} candys - tableau avec noms des 4 nourritures  
 * @param {number} tileSize - taille d'une case du plateau 15x15
 * @param {number} canvasWidth - largeur du canvas 
 * @param {number} canvasHeight - hauteur du canvas
 * @param {array} snakeSegments - tableau representant le corps du serpent 
 * genere une nourriture aleatoirement 
 * verifie qu'elle n'est pas sur le serpent et a l'interieur du canvas
*/
function generateFood(candys, cellSize, canvasWidth, canvasHeight, snakeSegments) {
    //A FAIRE : ATTENTION NOURRITURE PAS SUR SERPENT
    //ATTENTION NOURRITURE PAS EXTERIEUR CANVAS
    //----- genere un fruit aleatoirement 
    const indexRandom = Math.floor(Math.random() * candys.length);
    
    let candyChristmasName = candys[indexRandom];
    
    
    //----- choisi sa position aleatoirement
    let collisionFoodSnake = true;
    let foodX; 
    let foodY;
    
    
    while(collisionFoodSnake === true){
        collisionFoodSnake = false;
        
        foodX = Math.floor(Math.random() * (canvasWidth / cellSize)) * cellSize;
        foodY = Math.floor(Math.random() * (canvasHeight / cellSize)) * cellSize;
        
        for(let i = 0; i < snakeSegments.length; i++){
            if(snakeSegments[i].x === foodX && snakeSegments[i].y === foodY){
                collisionFoodSnake = true;
                console.log("Collision food et serpent !");
                break;
            }
        }
    }
    
    return {foodX, foodY, candyChristmasName, cellSize};
}


export default generateFood;