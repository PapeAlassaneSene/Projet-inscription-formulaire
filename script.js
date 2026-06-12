function inscription(){
    document.getElementById("connexion").style.display="none";

    document.getElementById("inscription").style.display="block";

}
function connexion(){
    document.getElementById("inscription").style.display="none";
    
    document.getElementById("connexion").style.display="block";
                                                                                                                                                                         
};                  
const form1 = document.getElementById("connexion");

form1.addEventListener("submit",function(newPage){
    newPage.preventDefault();
    
    window.location.href="pageAccueil.html";
    
});
const form2 = document.getElementById("inscription");

form2.addEventListener("submit",function(newPage){
    newPage.preventDefault();
    
    window.location.href="pageAccueil.html";
    
});
function deconnexion(){

    window.location.href=("index.html")
}

