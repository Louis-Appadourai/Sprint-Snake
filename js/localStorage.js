/** fonction qui sauvegarde le score d'un utilisateur dans local storage
 * @param {string} username - nom saisi par joueur 
 * @param {number} scoreFinal - score obtenu a la fin de la partie
*/
function saveScore(username, scoreFinal) {
    const lastScoresSaved = JSON.parse(localStorage.getItem("bestScoreFromUser")) || [];
    
    lastScoresSaved.push({username: username, score: scoreFinal});
    
    localStorage.setItem("bestScoreFromUser", JSON.stringify(lastScoresSaved));
}



/** fonction qui affiche les meilleurs scores sauvegardes depuis locale storage 
 * @param {} vide - parametre vide
 * si aucun score enregistrer --> mess par defaut s'affiche
*/
function displayBestScores(){
    const div = document.getElementById("bestScore");
    const bestScoreFromUser = localStorage.getItem("bestScoreFromUser"); 
    
    if(bestScoreFromUser === null) {
        div.innerHTML = `<p class = "userScore">Aucun score pour l'instant </p>`;
        return;
    }
    
    
    const lastScoresParse = JSON.parse(bestScoreFromUser);
    let textToDisplay = "";
    
    for(let i = 0; i < lastScoresParse.length; i++){
        textToDisplay += `${lastScoresParse[i].username} : ${lastScoresParse[i].score} <br>`
    }
    
    div.innerHTML = `<p class= "userScore"> ${textToDisplay} </p>`;
    return;
}



export {saveScore, displayBestScores };