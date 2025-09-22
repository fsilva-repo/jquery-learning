$(document).ready(function() {

  $(":input").hover(function () {
      // over
      $(this).css({
        "box-shadow": "0 0 7px rgb(81, 167, 238)"
      });
    }, function () {
      // out
      $(this).css({
        "box-shadow": "none"
      });
    }
  );

  // $('form').on('submit', function(e) {
  //   e.preventDefault();
  //   window.open('./hello.html', '_blank');
  // });
  // window.location.assign(document.getElementById('next-page').href);    
});