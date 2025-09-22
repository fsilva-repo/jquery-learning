
const form = document.querySelector('form');
const nextPageLink = document.getElementById('next-page');

form.addEventListener('submit', function(event) {
  event.preventDefault();
  window.open('./hello.html', '_blank');
});
//window.location.assign(document.getElementById('next-page').href);