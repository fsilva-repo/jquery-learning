
// Usando JavaScript puro
// habilite o código abaixo comentado se a tag <script> estiver no <head> do HTML
//document.addEventListener("DOMContentLoaded", function() {

  const divBlockThree = document.querySelector(".div-two #three-block");
  const changeToMagenta = function() {
  const divBlockFour = document.querySelector(".div-two #four-block");
    divBlockThree.style.backgroundColor = "rgb(255, 0, 255)";
    divBlockThree.style.borderRadius = "50%";
    divBlockFour.style.display = "none";
  }
  
  divBlockThree.addEventListener("click", changeToMagenta );
//});
