// const liList = document.getElementsByTagName('li');
// for(const li of liList) {
//     // console.log(li.innerText);
// }

// const oneElement = document.getElementsByClassName('new');
// oneElement.innerText = 'Hehe Changed';
// // console.log(oneElement.innerText)

// // QuareSelector

// const selector = document.querySelector('.section #five');

// // console.log(selector.innerText);

// const selectorAll = document.querySelectorAll('section ul li');
// for(let element of selectorAll) {
//     console.log(element.innerText + 'Hehe Done');
// }


// const element = document.getElementById('five');

// element.style.fontSize = '50px';
// element.style.fontWeight = 'bold';
// element.style.color = 'red';
// element.style.textAlign = 'center';

// element.classList.add('text');



const liList = document.querySelectorAll('li');
for(const li of liList) {
    li.classList.add('text')
}