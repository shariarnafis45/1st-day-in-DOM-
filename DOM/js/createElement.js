
// create element and set inner attribute or text
const newHeading = document.createElement('h1');
newHeading.innerText = 'Hello World I am from Js';
newHeading.classList.add('text');

// find the parent where i wanna add Element 
const section = document.querySelector('#section');
// append the child to the parent
section.appendChild(newHeading);