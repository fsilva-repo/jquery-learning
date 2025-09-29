$(document).ready(function () {
  $("button").on("click", function () {
    
    if ($(this).attr("id") === "blue") {
      $("ul li").css("color", "blue");

    } else if ($(this).attr("id") === "orange") {
      $("ul li").css("color", "orange");

    } else if ($(this).attr("id") === "red") {
      $("ul li").css("color", "red");

    } else if ($(this).attr("id") === "green") {
      $("ul li").css("color", "green");

    } else if ($(this).attr("id") === "yellow") {
      $("ul li").css("color", "yellow");

    } else if ($(this).attr("id") === "purple") {
      $("ul li").css("color", "purple");
    }

    if ($(this).attr("id") === "blackWhite") {
      $(".box-list").toggleClass("black");
    }
  });
});