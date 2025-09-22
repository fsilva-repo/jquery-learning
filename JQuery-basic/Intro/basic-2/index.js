
const button = document.querySelector('#hideButtonJS');
const ul = document.querySelector('.hideElementJS ul');
const msg = document.querySelector('#msg-vanilla');

const hideElement = function() {
  msg.style.display = 'block';
  ul.style.display = 'none';
};

button.addEventListener('click', hideElement);
