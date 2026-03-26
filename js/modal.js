//------------------------------------------------------------//
// ------------------------ VARIABLES ----------------------- //
//------------------------------------------------------------//
const levels = {
    easy: 150,
    medium: 100,
    hard: 50
};


export let currentSpeed = levels.easy;

//modal de fin 
let modal;
let modalMessage;




//------------------------------------------------------------//
// ------------------------ FONCTIONS ----------------------- //
//------------------------------------------------------------//

//---------------- modal de debut 
/** fonction qui affiche une modale permettant de choisir niv de difficulté 
 * @param {} vide - parametre vide 
 * cree dynamiquement des elements HTML 
 * assigne la vitesse de jeu selon le niveau choisi
*/
function levelChoice(){
    modal = document.createElement("div");
    modal.id = "levelModal";
    modal.classList.add("levelModal");
    
    const box = document.createElement("div");
    box.classList.add("box");
    
    const hTwo = document.createElement("h2");
    hTwo.classList.add("title");
    hTwo.textContent = "Choisis une difficultée : ";
    box.appendChild(hTwo);
    
    for(let levelCurrent of Object.keys(levels)){
        const btnlevel = document.createElement("button");
        btnlevel.textContent = levelCurrent.toUpperCase();
        btnlevel.classList.add("btnlevel");
        
        
        btnlevel.addEventListener("click", () => {
            currentSpeed = levels[levelCurrent];
            document.body.removeChild(modal);
        });
        
        box.appendChild(btnlevel);
    }
    
    modal.appendChild(box)
    document.body.appendChild(modal);
}




//---------------- EN PLUS POUR GAME OVER - modal de fin
/** fonction qui cree et ajoute le modal de fin dans DOM 
 * @param {} vide - parametre vide 
 * cree un element modal qui contient un message 
 * cree un button pour fermer la fenetre 
 * le modal et son contenu son ajoute a la fin du body 
*/
function createGameOverModal() {
    modal = document.createElement("div");
    modal.id = "gameOverModal";
    modal.classList.add("modal");
    
    const modalContent = document.createElement("div");
    modalContent.classList.add("modalContent");
    
    modalMessage = document.createElement("p");
    modalMessage.id = "modalMessage";

    const closeBtn = document.createElement("button");
    closeBtn.textContent = "Fermer";
    
    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    })
    
    //assemblage content dans modal dans body
    modalContent.appendChild(modalMessage);
    modalContent.appendChild(closeBtn);
    modal.appendChild(modalContent);
    
    document.body.appendChild(modal);
}




/** fonction qui affiche le modal de fin de jeu 
 * @param {} vide - parametre vide 
 * met a jour le texte du modalMessage = string + number 
 * le rend visible en touchant le CSS 
*/ 
function showModalMessageOver(score) {
    if(modal === null || modalMessage === null) {
        return;
    }
    
    modalMessage.textContent = `Game Over !! \n Score : ${score}`;
    modal.style.display = "flex";
}






export { createGameOverModal, showModalMessageOver, levelChoice};