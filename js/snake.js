/** classe representant le serpent du jeu 
 * gere le corps du serpent
 * gere son deplacement 
 * gere sa direction 
 * gere la detection des collisions et la croissant 
 * affiche le dessin sur le canvas 
*/
class Snake {
  constructor(directionX, directionY) {
    this._directionX = 0;
    this._directionY = 0;
    this._segments = [
      {x: 150, y: 150},
      {x: 135, y: 150},
      {x: 120, y: 150},
    ];
  }
  
  
  
  
  /** methode qui change la direction du serpent 
   * empeche le serpent de faire demi-tour sur lui meme 
   * @param {number} newDirectionX - nouvelle direction sur l'ax X
   * @param {number} newDirectionY - nouvelle direction sur l'ax Y
  */
  changeDirection(newDirectionX, newDirectionY){
    if(this._directionX + newDirectionX === 0 && this._directionY + newDirectionY === 0){
      return;
    }
    
    this._directionX = newDirectionX;
    this._directionY = newDirectionY;
  }
  
  
  
  
  /** methode qui deplace le serpent d'une case selon la direction 
   * empeche le mouvement sur position 0:0 sert au debut du jeu 
   * met a jour les coordonnees en decalant le corps 
   * ajoute un nouveau segment pour la tete 
  */
  move(){
    if(this._directionX === 0 && this._directionY === 0) {
      return;
    }
    
    const headSnakeSegment = this._segments[0];
    const newHeadSnakeSegment = {x: headSnakeSegment.x + this._directionX, y: headSnakeSegment.y + this._directionY};
  
    for(let i = this._segments.length - 1; i > 0; i--){
      this._segments[i].x = this._segments[i - 1].x;
      this._segments[i].y = this._segments[i - 1].y;
    }
    
    this._segments[0] = newHeadSnakeSegment;
  }
  
  
  
  
  /** methode qui maintient ou augmente la taille du serpent 
   * @param {boolean} snakeEating - indique true si le serpent a mange 
  */
  maintainSize(snakeEating){
    if(snakeEating === true){
      const lastSegmentSnake = this._segments[this._segments.length - 1];
      this._segments.push({x: lastSegmentSnake.x, y: lastSegmentSnake.y});
    }
  }
  
  
  
  
  /** methode qui verifie les collisions avec les murs ou son corps
   * @param {number} widthBoard - largeur du plateau 
   * @param {number} heightBoard - hauteur du plateau 
   * @return {boolean} true si collision detectee 
  */
  checkCollision(widthBoard, heightBoard) {
    const headSnakeSegment = this._segments[0];
    
    if(headSnakeSegment.x < 0 || headSnakeSegment.x >= widthBoard || headSnakeSegment.y < 0 || headSnakeSegment.y >= heightBoard){
      return true; 
    }
    
    for(let index = 1; index < this._segments.length; index++){
      if(headSnakeSegment.x === this._segments[index].x && headSnakeSegment.y === this._segments[index].y) {
        return true;
      }
    }
    return false;
  }
  
  
  
  
  /** methode qui dessine le serpent sur le canvas
   * la tete est dessinee vert avec le chapeau et le corps en vert clair 
   * @param {CanvasRenderingContext2D} ctx - contexte du canvas 2d ici
   * @param {number} cellSize - taille d'un segment serpent = case
  */
  draw(ctx, cellSize){
    for(let i = 0; i < this._segments.length; i++){
      const segmentCurrent = this._segments[i];
      
      //----- tete 
      if(i === 0){
        ctx.fillStyle = "darkgreen";
        ctx.fillRect(segmentCurrent.x, segmentCurrent.y, cellSize, cellSize);
        
        //yeux 
        ctx.fillStyle = "black";
        ctx.fillRect(segmentCurrent.x + cellSize * 0.25, segmentCurrent.y + cellSize * 0.25, 3, 3);
        ctx.fillRect(segmentCurrent.x + cellSize * 0.65, segmentCurrent.y + cellSize * 0.25, 3, 3);
        
        //----- chapeau 
        const hatWidth = cellSize; 
        const hatHeight = cellSize;
        
        ctx.fillStyle = "red";
        ctx.beginPath(); 
        ctx.moveTo(segmentCurrent.x, segmentCurrent.y) ;
        ctx.lineTo(segmentCurrent.x + hatWidth, segmentCurrent.y);
        ctx.lineTo(segmentCurrent.x + hatWidth / 2, segmentCurrent.y - hatHeight);
        ctx.closePath();
        ctx.fill();
        
        //----- pompom blanc
        ctx.fillStyle = "white"; 
        ctx.beginPath();
        ctx.arc(segmentCurrent.x + hatWidth / 2, segmentCurrent.y - hatHeight, hatHeight / 4, 0, Math.PI * 2);
        ctx.fill();
        
      } else {
        //corps
        ctx.fillStyle = "green";
        ctx.fillRect(segmentCurrent.x, segmentCurrent.y, cellSize, cellSize);
        
        
        //----- guirlande 
        const lightColors = ["#8DB9BA", "#35FF00", "#FF0000", "#FAB93E", "#D16D9E"];
        
        ctx.strokeStyle = "black";
        ctx.beginPath();
        
        if(i % 2 === 0) {
          ctx.moveTo(segmentCurrent.x, segmentCurrent.y);
          ctx.lineTo(segmentCurrent.x + cellSize, segmentCurrent.y + cellSize);
        } else {
          ctx.moveTo(segmentCurrent.x, segmentCurrent.y + cellSize);
          ctx.lineTo(segmentCurrent.x + cellSize, segmentCurrent.y)
        }
        
        ctx.stroke();
        
        //boule couleur
        ctx.fillStyle = lightColors[ i % lightColors.length];
        ctx.beginPath();
        ctx.arc(segmentCurrent.x + cellSize / 2, segmentCurrent.y + cellSize /2, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}


export default Snake;