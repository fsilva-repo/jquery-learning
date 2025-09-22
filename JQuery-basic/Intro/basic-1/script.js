// Mudando estiloscom o JQuery
$(document).ready(function(){

  $("#one-block").click(function(){
    $(this).css("background-color", "rgb(8, 202, 202)");
    $(this).css("border-radius", "50%");
    $("#two-block").hide();
  });

   $("#five-block").click(function(){
    $(this).css("background-color", "yellow");
    $(this).css("border-radius", "50%");
    $("#six-block").hide();
  });

}); 